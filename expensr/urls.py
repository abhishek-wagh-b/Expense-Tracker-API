from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter

from expenses.views import (
    ExpenseViewSet,
    register,        # function-based view
    login,           # function-based view
    MonthlySummaryView,  # class-based view
)

router = DefaultRouter()
router.register("expenses", ExpenseViewSet, basename="expense")

urlpatterns = [
    path("admin/", admin.site.urls),
    path("", include(router.urls)),
    path("register", register, name="register"),  # function view
    path("login", login, name="login"),           # function view
    path("expenses/monthly_summary", MonthlySummaryView.as_view(), name="monthly_summary"),
]
