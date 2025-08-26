from django.contrib import admin
from django.urls import path, include
from rest_framework.authtoken import views # Import this

urlpatterns = [
    path('admin/', admin.site.urls),
    # Include the URLs from our 'api' app under the 'api/' prefix
    path('api/', include('api.urls')),

    # Add the DRF endpoint for obtaining a token
    path('api-token-auth/', views.obtain_auth_token, name='api_token_auth'),
]