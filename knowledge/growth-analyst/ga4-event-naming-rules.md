# Analytics event naming rules and reserved names (Google Analytics 4)

- Source: Event naming rules - Analytics Help — https://support.google.com/analytics/answer/13316687?hl=en (accessed 2026-11-30)
- Publisher: Google (Google Analytics Help Center)
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for growth-analyst: an event plan fails quietly if names collide with reserved ones or break formatting rules. Even when a site uses another tool, these GA4 rules are a widely used, checkable baseline for naming events and parameters.

## Key facts
- Google Analytics 4 event names are case sensitive, so my_event and My_Event are counted as two different events.
- Google Analytics 4 event names must start with a letter and may contain only letters, numbers and underscores, with no spaces.
- Google Analytics 4 event names may include English and non-English words and letters.
- Google Analytics 4 shows an error if a custom event uses a reserved prefix or reserved event name; the reserved list is not exhaustive and may change.
- For web data streams, Google Analytics 4 reserves the event-name prefix query_id.
- Reserved Google Analytics 4 web event names include page_view, session_start, first_visit, user_engagement, click, scroll, error, file_download, form_start, form_submit, video_start, video_progress and view_search_results.
- Reserved Google Analytics 4 web event names also include ad_impression, app_remove, app_store_refund, app_store_subscription_cancel, app_store_subscription_renew, in_app_purchase and view_complete.
- Reserved Google Analytics 4 event parameter names, which cannot be used for custom dimensions or metrics, include user_id, userid, uid, cid, customer_id, session_id, sid, currency, gclid and dclid.
- Google Analytics 4 event parameter names cannot begin with an underscore, firebase_, ga_, google_ or gtag.
- Google Analytics 4 user property names cannot begin with an underscore, firebase_, ga_ or google_, and names such as first_visit_time and session_number are reserved.
- Reserved Google Analytics 4 item parameter names include item_id, item_name, item_brand, item_category to item_category5, item_variant, promotion_id and promotion_name.
- Mobile (Android and iOS) Google Analytics 4 streams reserve extra event names such as app_install, app_update, app_exception, notification_open and os_update.

## How to apply it here
- Name custom events in lower-case snake_case object_action form (for example lesson_completed) so they never clash on case and always start with a letter.
- Check every proposed event and parameter name against the reserved lists before shipping, even if a different analytics tool is used today.
- Avoid generic names such as click, error or scroll for custom events; describe the object and action instead.
- Never invent parameters named like user or session identifiers; keep identifiers out of event properties entirely.
