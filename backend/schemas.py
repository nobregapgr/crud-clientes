

from pydantic import BaseModel, EmailStr, Field, ConfigDict


class ClienteCreate(BaseModel):
    nome: str = Field(min_length=2, max_length=100)
    email: EmailStr
    idade: int = Field(ge=1, le=120)


class ClienteUpdate(BaseModel):
    nome: str = Field(min_length=2, max_length=100)
    email: EmailStr
    idade: int = Field(ge=1, le=120)


class ClienteResponse(BaseModel):
    id: int
    nome: str
    email: EmailStr
    idade: int

    model_config = ConfigDict(from_attributes=True)
