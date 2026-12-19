import json
from typing import Any, Literal

from pydantic import (
    BaseModel,
    ConfigDict,
    Field,
    field_validator,
)

CoachMode = Literal["explain", "review", "improve"]


class AICoachRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    sql: str = Field(min_length=1, max_length=12000)
    mode: CoachMode = "explain"
    execution_plan: dict[str, Any] | None = None
    consent: bool = False

    @field_validator("sql")
    @classmethod
    def validate_sql(cls, value: str) -> str:
        value = value.strip()

        if not value:
            raise ValueError("SQL query cannot be empty.")

        return value

    @field_validator("consent")
    @classmethod
    def require_consent(cls, value: bool) -> bool:
        if not value:
            raise ValueError(
                "Consent is required before sending SQL to the AI provider."
            )
        return value
    @field_validator("execution_plan")
    @classmethod
    def validate_execution_plan(
        cls,
        value: dict[str, Any] | None,
    ) -> dict[str, Any] | None:
        if value is None:
            return value

        size = len(
            json.dumps(value, separators=(",", ":")).encode("utf-8")
        )

        if size > 30_000:
            raise ValueError("Execution plan exceeds the 30 KB limit.")

        return value


class AICoachFinding(BaseModel):
    severity: Literal["info", "warning", "high"]
    title: str = Field(max_length=120)
    evidence: str = Field(max_length=500)
    explanation: str = Field(max_length=1200)


class AICoachResponse(BaseModel):
    summary: str = Field(max_length=1500)

    explanation: list[str] = Field(max_length=8)

    findings: list[AICoachFinding] = Field(max_length=6)

    recommendations: list[str] = Field(max_length=8)

    suggested_sql: str = Field(max_length=12000)

    rewrite_notes: list[str] = Field(max_length=6)