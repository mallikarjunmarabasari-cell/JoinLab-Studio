from collections import deque
from time import monotonic

from fastapi import APIRouter, Depends, HTTPException, status

from app.api.dependencies import get_current_user
from app.schemas.ai_coach import AICoachRequest, AICoachResponse
from app.services.ai_coach import generate_ai_coach_response


router = APIRouter()

REQUEST_WINDOW_SECONDS = 60
MAX_REQUESTS_PER_WINDOW = 5

# Best-effort per-account throttling for a single backend process.
_user_request_times: dict[str, deque[float]] = {}


@router.post(
    "/sql-coach",
    response_model=AICoachResponse,
    summary="Analyze SQL with the AI SQL Coach",
    description=(
        "Explain, review, or suggest improvements for a PostgreSQL query. "
        "Requires authenticated access and explicit consent."
    ),
)
async def sql_coach(
    payload: AICoachRequest,
    current_user=Depends(get_current_user),
) -> AICoachResponse:
    if not payload.consent:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Consent is required before sending SQL to the AI provider.",
        )

    user_id = str(current_user.id)
    now = monotonic()

    requests = _user_request_times.setdefault(user_id, deque())

    while requests and now - requests[0] >= REQUEST_WINDOW_SECONDS:
        requests.popleft()

    if len(requests) >= MAX_REQUESTS_PER_WINDOW:
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="AI request limit reached. Try again in one minute.",
        )

    requests.append(now)

    return await generate_ai_coach_response(payload)