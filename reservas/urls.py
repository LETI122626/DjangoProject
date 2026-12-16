from django.urls import path
from . import views

urlpatterns = [
    path('api/signup/', views.signup),
    path('api/login/', views.login_view),

    path('api/user/', views.user_view),
    path('api/campos/', views.campos_view),
    path('api/campos/<int:campo_id>/', views.campo_detail_view),
    path('api/reservas/', views.reservas_view),
    path('api/admin/reservas/', views.admin_reservas_view),
    path('api/admin/reservas/<int:reserva_id>/', views.admin_reserva_delete_view),
]