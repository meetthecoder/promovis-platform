from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path
from django.views.generic import RedirectView

from blog.api import PostDetailView, PostListView
from contact.api import EnquiryCreateView
from portfolio.api import CaseStudyListView
from website.api import HomeView, SiteView

admin.site.site_title = "Promovis Admin"
admin.site.index_title = "Dashboard"

api = [
    path("site/", SiteView.as_view()),
    path("home/", HomeView.as_view()),
    path("case-studies/", CaseStudyListView.as_view()),
    path("posts/", PostListView.as_view()),
    path("posts/<slug:slug>/", PostDetailView.as_view()),
    path("enquiries/", EnquiryCreateView.as_view()),
]

urlpatterns = [
    path("", RedirectView.as_view(url="/admin/", permanent=False)),
    path("admin/", admin.site.urls),
    path("api/", include(api)),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
