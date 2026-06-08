from django.contrib import admin
from django.urls import path
from authentication.views import login_page, home


urlpatterns = [

    path('admin/', admin.site.urls),

    path('', login_page, name='login'),

    path('home/', home, name='home'),

    path('logout/', login_page, name='logout'),
]