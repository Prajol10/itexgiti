from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    email = models.EmailField(unique=True)
    full_name = models.CharField(max_length=255, blank=True)
    bio = models.TextField(blank=True)
    avatar = models.URLField(blank=True)
    
    # Skill levels (1-10)
    python_skill = models.IntegerField(default=1)
    react_skill = models.IntegerField(default=1)
    backend_skill = models.IntegerField(default=1)
    postgresql_skill = models.IntegerField(default=1)
    
    # Stats
    total_commits = models.IntegerField(default=0)
    total_projects = models.IntegerField(default=0)
    learning_streak = models.IntegerField(default=0)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return self.username
    
    class Meta:
        ordering = ['-created_at']
        


