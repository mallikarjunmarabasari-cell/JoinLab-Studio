import asyncio
import logging

import edge_tts

from fastapi import APIRouter, Depends, HTTPException, Response, status

from app.api.dependencies import get_current_user
from app.schemas.tts import SpeechRequest


router = APIRouter()
logger = logging.getLogger(__name__)

MAX_AUDIO_BYTES = 4 * 1024 * 1024
SYNTHESIS_TIMEOUT_SECONDS = 35


def get_edge_rate(rate: float) -> str:
    """Convert the SQLDesk speed multiplier to an Edge TTS percentage."""
    percentage = round((rate - 1.0) * 100)
    return f"{percentage:+d}%"


@router.post(
    "/speech",
    response_class=Response,
    summary="Generate speech audio",
    description="Generate MP3 speech using one of SQLDesk's approved voices.",
)
async def generate_speech(
    payload: SpeechRequest,
    current_user=Depends(get_current_user),
) -> Response:
    # Authentication is enforced through the shared Supabase dependency.
    # The user object is intentionally not exposed in the response.

    communicator = edge_tts.Communicate(
        text=payload.text,
        voice=payload.voice,
        rate=get_edge_rate(payload.rate),
        max_retries=1,
        retry_delay=0.5,
        connect_timeout=10,
        receive_timeout=25,
    )

    audio = bytearray()

    try:
        async with asyncio.timeout(SYNTHESIS_TIMEOUT_SECONDS):
            async for message in communicator.stream():
                if message.get("type") != "audio":
                    continue

                audio_chunk = message.get("data")

                if not audio_chunk:
                    continue

                audio.extend(audio_chunk)

                if len(audio) > MAX_AUDIO_BYTES:
                    raise HTTPException(
                        status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
                        detail="Generated audio exceeds the allowed size.",
                    )

    except HTTPException:
        raise

    except TimeoutError as exc:
        logger.warning(
            "Edge TTS timed out for voice %s",
            payload.voice,
        )
        raise HTTPException(
            status_code=status.HTTP_504_GATEWAY_TIMEOUT,
            detail="Speech generation timed out. Please try again.",
        ) from exc

    except Exception as exc:
        logger.warning(
            "Edge TTS failed for voice %s (%s)",
            payload.voice,
            type(exc).__name__,
        )
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="Speech service is temporarily unavailable.",
        ) from exc

    if not audio:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="The speech service returned no audio.",
        )

    return Response(
        content=bytes(audio),
        media_type="audio/mpeg",
        headers={
            "Cache-Control": "no-store",
            "X-Content-Type-Options": "nosniff",
            "Content-Disposition": 'inline; filename="sqldesk-speech.mp3"',
        },
    )
