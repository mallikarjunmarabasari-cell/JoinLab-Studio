from typing import Literal

from pydantic import BaseModel, ConfigDict, Field, field_validator


VoiceName = Literal[
    "en-IN-NeerjaNeural",
    "en-US-AndrewNeural",
    "en-GB-SoniaNeural",
]

SpeechRate = Literal[0.5, 0.75, 1.0, 1.5, 1.75, 2.0]


class SpeechRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    text: str = Field(min_length=1, max_length=1200)
    voice: VoiceName = "en-IN-NeerjaNeural"
    rate: SpeechRate = 1.0

    @field_validator("text")
    @classmethod
    def validate_text(cls, value: str) -> str:
        value = value.strip()

        if not value:
            raise ValueError("Speech text cannot be empty.")

        return value
