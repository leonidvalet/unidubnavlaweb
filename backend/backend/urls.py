from django.contrib import admin
from django.urls import path, include
from posts import views as post_views

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('posts.urls')),
    path('api/auth/user/', post_views.get_user_data),
]