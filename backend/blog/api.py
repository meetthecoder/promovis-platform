from django.shortcuts import get_object_or_404
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Post


def post_summary(request, post):
    return {
        "slug": post.slug,
        "category": post.category,
        "title": post.title,
        "excerpt": post.excerpt,
        "read": f"{post.read_minutes} min read",
        "date": f"{post.published_at:%b} {post.published_at.day}, {post.published_at:%Y}",
        "publishedAt": post.published_at.isoformat(),
        "color": post.color,
        "image": request.build_absolute_uri(post.cover.url) if post.cover else None,
    }


class PostListView(APIView):
    def get(self, request):
        return Response([post_summary(request, p) for p in Post.objects.filter(is_published=True)])


class PostDetailView(APIView):
    def get(self, request, slug):
        post = get_object_or_404(Post, slug=slug, is_published=True)
        return Response({**post_summary(request, post), "body": post.body})
