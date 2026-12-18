from rest_framework import serializers
from .models import Campo, Reserva


class CampoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Campo
        fields = ('id', 'nome', 'modalidade', 'preco')


