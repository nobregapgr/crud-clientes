
from fastapi.middleware.cors import CORSMiddleware
import schemas
from sqlalchemy.exc import IntegrityError
from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from database import SessionLocal
import models

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.post("/clientes", response_model=schemas.ClienteResponse)
def criar_cliente(
    dados: schemas.ClienteCreate,
    db: Session = Depends(get_db)
):
    novo_cliente = models.Cliente(
        nome=dados.nome,
        email=dados.email,
        idade=dados.idade
    )

    db.add(novo_cliente)

    try:
        db.commit()
        db.refresh(novo_cliente)

    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=409,
            detail="Este e-mail já está cadastrado."
        )

    return novo_cliente


@app.get("/clientes", response_model=list[schemas.ClienteResponse])
def listar_clientes(db: Session = Depends(get_db)):
    clientes = db.query(models.Cliente).all()

    return clientes


@app.put("/clientes/{cliente_id}", response_model=schemas.ClienteResponse)
def atualizar_cliente(
    cliente_id: int,
    dados: schemas.ClienteUpdate,
    db: Session = Depends(get_db)
):
    cliente = db.query(models.Cliente).filter(
        models.Cliente.id == cliente_id
    ).first()

    if cliente is None:
        raise HTTPException(
            status_code=404,
            detail="Cliente não encontrado."
        )

    cliente.nome = dados.nome
    cliente.email = dados.email
    cliente.idade = dados.idade

    try:
        db.commit()
        db.refresh(cliente)

    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=409,
            detail="Este e-mail já está cadastrado para outro cliente."
        )

    return cliente


@app.delete("/clientes/{cliente_id}")
def excluir_cliente(
    cliente_id: int,
    db: Session = Depends(get_db)
):
    cliente = db.query(models.Cliente).filter(
        models.Cliente.id == cliente_id
    ).first()

    if cliente is None:
        raise HTTPException(
            status_code=404,
            detail="Cliente não encontrado."
        )

    db.delete(cliente)
    db.commit()

    return {"mensagem": "Cliente excluído com sucesso."}
