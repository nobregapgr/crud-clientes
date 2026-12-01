
from sqlalchemy import Column, Integer, String, TIMESTAMP, text
from database import Base


class Cliente(Base):
    __tablename__ = "dados_cliente"

    id = Column(Integer, primary_key=True, autoincrement=True)
    nome = Column(String(100), nullable=False)
    email = Column(String(150), nullable=False, unique=True)
    idade = Column(Integer, nullable=False)
    cadastro_criado_em = Column(
        TIMESTAMP,
        server_default=text("CURRENT_TIMESTAMP")
    )
