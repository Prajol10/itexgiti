from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User

@admin.register(User)
class UserAdmin(BaseUserAdmin):
    list_display = ['username', 'email', 'full_name', 'total_commits', 'learning_streak', 'created_at']
    list_filter = ['created_at', 'learning_streak']
    search_fields = ['username', 'email', 'full_name']
    
    fieldsets = BaseUserAdmin.fieldsets + (
        ('Profile', {'fields': ('full_name', 'bio', 'avatar')}),
        ('Skills', {'fields': ('python_skill', 'react_skill', 'backend_skill', 'postgresql_skill')}),
        ('Stats', {'fields': ('total_commits', 'total_projects', 'learning_streak')}),
    )
