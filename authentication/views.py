from django.shortcuts import render, redirect

from django.contrib.auth.models import User

from django.contrib.auth import (
    authenticate,
    login,
    logout
)

from django.contrib import messages


# =========================
# LOGIN + REGISTER
# =========================

def login_page(request):
    if request.method == "POST":

        action = request.POST.get('action')

        username = request.POST.get('username')

        email = request.POST.get('email')

        password = request.POST.get('password')

        confirm_password = request.POST.get(
            'confirm_password'
        )

        # =========================
        # CREATE ACCOUNT
        # =========================

        if action == "create":

            # PASSWORD MATCH CHECK

            if password != confirm_password:
                messages.error(
                    request,
                    "Passwords do not match"
                )

                return redirect('/')

            # USERNAME EXISTS

            if User.objects.filter(
                    username=username
            ).exists():
                messages.error(
                    request,
                    "Username already exists"
                )

                return redirect('/')

            # EMAIL EXISTS

            if User.objects.filter(
                    email=email
            ).exists():
                messages.error(
                    request,
                    "Email already exists"
                )

                return redirect('/')

            # CREATE USER

            user = User.objects.create_user(
                username=username,
                email=email,
                password=password
            )

            user.save()

            # AUTO LOGIN AFTER SIGNUP

            login(request, user)

            messages.success(
                request,
                "Account Created Successfully"
            )

            return redirect('/home/')


        # =========================
        # LOGIN
        # =========================

        elif action == "login":

            user = authenticate(
                request,
                username=username,
                password=password
            )

            if user is not None:

                login(request, user)

                # ADMIN LOGIN
                #
                # if user.is_superuser:
                #     return redirect('/admin/')

                # NORMAL USER LOGIN

                return redirect('/home/')


            else:

                messages.error(
                    request,
                    "Invalid Username or Password"
                )

                return redirect('/')

    return render(request, 'login.html')


# =========================
# HOME PAGE
# =========================

def home(request):
    if request.user.is_authenticated:
        return render(
            request,
            'home.html'
        )

    return redirect('/')


# =========================
# LOGOUT
# =========================

def logout_page(request):
    logout(request)

    return redirect('/')



