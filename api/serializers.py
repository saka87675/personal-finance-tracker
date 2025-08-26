

from rest_framework import serializers
from .models import Category, Transaction
from django.contrib.auth.models import User # <-- Import User model
from django.contrib.auth.password_validation import validate_password # <-- Import password validator

# ... (keep your existing serializers) ...

class UserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, required=True, validators=[validate_password])
    password2 = serializers.CharField(write_only=True, required=True)

    class Meta:
        model = User
        fields = ('username', 'password', 'password2')

    def validate(self, attrs):
        if attrs['password'] != attrs['password2']:
            raise serializers.ValidationError({"password": "Password fields didn't match."})
        return attrs

    def create(self, validated_data):
        user = User.objects.create(
            username=validated_data['username']
        )
        user.set_password(validated_data['password'])
        user.save()
        return user
class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name']


class TransactionSerializer(serializers.ModelSerializer):
    # We use StringRelatedField to display the category name instead of its ID.
    # This is read-only, which is fine for listing transactions.
    category_name = serializers.CharField(source='category.name', read_only=True)

    class Meta:
        model = Transaction
        fields = [
            'id',
            'category',
            'category_name', # The read-only field we added
            'amount',
            'description',
            'date',
            'transaction_type'
        ]
        # Make the 'category' field write-only. We don't need to see the ID on GET,
        # but we need to provide it on POST/PUT.
        extra_kwargs = {
            'category': {'write_only': True}
        }