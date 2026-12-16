from django.contrib.auth.models import User
from django.contrib.auth import authenticate, login, logout
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from .models import Campo, Reserva
from .serializers import CampoSerializer


@api_view(['POST'])
def signup(request):
    username = request.data.get('username')
    email = request.data.get('email')
    password = request.data.get('password')

    if not username or not email or not password:
        return Response(
            {'msg': 'Preenche o username, o email e a password.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    if User.objects.filter(username=username).exists():
        return Response(
            {'msg': 'Esse nome de utilizador já existe.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    if User.objects.filter(email=email).exists():
        return Response(
            {'msg': 'Já existe uma conta registada com esse email.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    user = User.objects.create_user(username=username, email=email, password=password)
    return Response(
        {'msg': f'Utilizador {user.username} criado com sucesso!'},
        status=status.HTTP_201_CREATED
    )


@api_view(['POST'])
def login_view(request):
    email = request.data.get('email')
    password = request.data.get('password')

    if not email or not password:
        return Response(
            {'msg': 'Preenche o email e a password.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    utilizador = User.objects.filter(email=email).first()
    if utilizador is None:
        return Response(
            {'msg': 'Email ou password inválidos.'},
            status=status.HTTP_401_UNAUTHORIZED
        )

    user = authenticate(request, username=utilizador.username, password=password)

    if user is not None:
        login(request, user)
        return Response({
            'msg': 'Sessão iniciada com sucesso!',
            'is_superuser': user.is_superuser,
        })
    else:
        return Response(
            {'msg': 'Email ou password inválidos.'},
            status=status.HTTP_401_UNAUTHORIZED
        )


'''
@api_view(['GET'])
def logout_view(request):
    logout(request)
    return Response({'msg': 'Sessão terminada com sucesso.'})
'''

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def user_view(request):
    return Response({
        'username': request.user.username,
        'is_superuser': request.user.is_superuser,
    })


@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def reservas_view(request):
    if request.method == 'GET':
        reservas = Reserva.objects.filter(utilizador=request.user)
        dados = []
        for r in reservas:
            dados.append({
                'id': r.id,
                'utilizador': r.utilizador.username,
                'campo': r.campo.nome,
                'data': r.data,
                'hora': r.hora,
            })
        return Response(dados)

    if request.method == 'POST':
        campo_id = request.data.get('campo')
        data = request.data.get('data')
        hora = request.data.get('hora')

        if not campo_id or not data or not hora:
            return Response(
                {'msg': 'Preenche todos os campos obrigatórios.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            campo = Campo.objects.get(id=campo_id)
        except Campo.DoesNotExist:
            return Response(
                {'msg': 'Campo não encontrado.'},
                status=status.HTTP_404_NOT_FOUND
            )

        if Reserva.objects.filter(campo=campo, data=data, hora=hora).exists():
            return Response(
                {'msg': 'Este campo já está reservado para essa data e hora.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        Reserva.objects.create(
            utilizador=request.user,
            campo=campo,
            data=data,
            hora=hora
        )
        return Response(
            {'msg': 'Reserva confirmada com sucesso!'},
            status=status.HTTP_201_CREATED
        )


@api_view(['GET', 'POST'])
def campos_view(request):
    if request.method == 'GET':
        campos = Campo.objects.all()
        serializer = CampoSerializer(campos, many=True)
        return Response(serializer.data)

    if request.method == 'POST':
        if not request.user.is_authenticated or not request.user.is_superuser:
            return Response(
                {'msg': 'Acesso restrito a administradores.'},
                status=status.HTTP_403_FORBIDDEN
            )
        serializer = CampoSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def campo_detail_view(request, campo_id):
    if not request.user.is_superuser:
        return Response(
            {'msg': 'Acesso restrito a administradores.'},
            status=status.HTTP_403_FORBIDDEN
        )

    try:
        campo = Campo.objects.get(id=campo_id)
    except Campo.DoesNotExist:
        return Response({'msg': 'Campo não encontrado.'}, status=status.HTTP_404_NOT_FOUND)

    campo.delete()
    return Response({'msg': 'Campo apagado com sucesso.'}, status=status.HTTP_204_NO_CONTENT)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def admin_reservas_view(request):
    if not request.user.is_superuser:
        return Response(
            {'msg': 'Acesso restrito a administradores.'},
            status=status.HTTP_403_FORBIDDEN
        )

    reservas = Reserva.objects.all()
    dados = []
    for r in reservas:
        dados.append({
            'id': r.id,
            'utilizador': r.utilizador.username,
            'campo': r.campo.nome,
            'data': r.data,
            'hora': r.hora,
        })
    return Response(dados)


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def admin_reserva_delete_view(request, reserva_id):
    if not request.user.is_superuser:
        return Response(
            {'msg': 'Acesso restrito a administradores.'},
            status=status.HTTP_403_FORBIDDEN
        )

    try:
        reserva = Reserva.objects.get(id=reserva_id)
    except Reserva.DoesNotExist:
        return Response({'msg': 'Reserva não encontrada.'}, status=status.HTTP_404_NOT_FOUND)

    reserva.delete()
    return Response({'msg': 'Reserva apagada com sucesso.'}, status=status.HTTP_204_NO_CONTENT)