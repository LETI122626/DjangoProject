from django.db import models
from django.contrib.auth.models import User


class Campo(models.Model):
    nome = models.CharField(max_length=100)
    modalidade = models.CharField(max_length=100)
    preco = models.DecimalField(max_digits=6, decimal_places=2, default=0.00)

    def __str__(self):
        return f"{self.nome} ({self.modalidade}) - {self.preco}€/h"


class Reserva(models.Model):
    utilizador = models.ForeignKey(User, on_delete=models.CASCADE)
    campo = models.ForeignKey(Campo, on_delete=models.CASCADE)
    data = models.DateField()
    hora = models.TimeField()

    def __str__(self):
        return f"{self.campo.nome} - {self.data} {self.hora} ({self.campo.modalidade}) ({self.utilizador.username})"