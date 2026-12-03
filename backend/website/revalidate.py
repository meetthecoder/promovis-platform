"""Tell the Next.js site to refresh its cached content after anything is edited in the admin."""

import json
import logging
import threading
import urllib.request

from django.apps import apps
from django.conf import settings
from django.db import transaction
from django.db.models.signals import post_delete, post_save

logger = logging.getLogger(__name__)

CMS_APPS = ("website", "portfolio", "blog")
_timer = None
_lock = threading.Lock()


def _send():
    url = f"{settings.FRONTEND_URL}/api/revalidate"
    request = urllib.request.Request(
        url,
        data=json.dumps({"tag": "cms"}).encode(),
        headers={"Content-Type": "application/json", "x-revalidate-secret": settings.FRONTEND_REVALIDATE_SECRET},
        method="POST",
    )
    try:
        urllib.request.urlopen(request, timeout=5).close()
    except Exception as exc:  # The site may be offline; content still updates on its own within the hour.
        logger.warning("Could not refresh the website cache: %s", exc)


def schedule_refresh(**kwargs):
    """Debounced: saving a form with many inline rows sends a single refresh."""
    if not settings.FRONTEND_REVALIDATE_SECRET:
        return

    def start():
        global _timer
        with _lock:
            if _timer:
                _timer.cancel()
            _timer = threading.Timer(1.0, _send)
            _timer.daemon = True
            _timer.start()

    transaction.on_commit(start)


def connect_signals():
    for label in CMS_APPS:
        for model in apps.get_app_config(label).get_models():
            post_save.connect(schedule_refresh, sender=model, dispatch_uid=f"refresh-save-{model._meta.label}")
            post_delete.connect(schedule_refresh, sender=model, dispatch_uid=f"refresh-delete-{model._meta.label}")
