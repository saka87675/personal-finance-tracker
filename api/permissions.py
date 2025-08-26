# api/permissions.py (UPDATED)

from rest_framework import permissions

class IsOwner(permissions.BasePermission):
    """
    Custom permission to only allow owners of an object to edit or view it.
    """

    def has_object_permission(self, request, view, obj):
        # Object-level permissions for editing, viewing, and deleting.
        # Ensures that only the owner of the object can access it.
        return obj.user == request.user

    def has_permission(self, request, view):
        # List-level permissions: only authenticated users can access the list.
        # The queryset in the view will then filter down to the current user's objects.
        return request.user and request.user.is_authenticated