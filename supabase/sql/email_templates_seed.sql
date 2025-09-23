insert into email_templates (step, subject, preheader, html, text_version, delay_hours) values
  (
    0,
    'Got it — pick a time or get started now',
    'Your mini-audit is queued. Choose a 15-min slot after 6pm or buy the Sprint.',
    '<p>Hi {{first_name}},</p><p>Thanks for outlining {{lead_pain}}. I''ll review {{company}}''s data model tonight and queue a 15-minute triage.</p><p><strong>Book a 15-minute after-hours slot:</strong> <a href="{{booking_link}}">Grab a time</a></p><p><strong>Ready to skip the call?</strong> Start the Starter Sprint now: <a href="{{stripe_link_starter}}">Checkout</a></p><p>You''ll get a short audit outline within 24 hours of booking. Talk soon!</p><p>— Mariano</p><p style="font-size:12px;color:#64748b;">Launch offer valid until {{offer_expires_at}}. Unsubscribe any time: {{offer_link}}</p>',
    'Hi {{first_name}},\n\nThanks for outlining {{lead_pain}}. I''ll review {{company}}''s data model tonight and queue a 15-minute triage.\n\nBook a 15-minute after-hours slot: {{booking_link}}\n\nReady to skip the call? Start the Starter Sprint now: {{stripe_link_starter}}\n\nYou''ll get a short audit outline within 24 hours of booking. Talk soon!\n\n— Mariano\nLaunch offer valid until {{offer_expires_at}}. Unsubscribe: {{offer_link}}',
    0
  ),
  (
    1,
    'How many leads slipped past owners last week?',
    'A quick calculator shows the hidden leakage.',
    '<p>Hi {{first_name}},</p><p>Quick math: when {{lead_pain}} drags, even a handful of unowned leads per day stacks into five figures of pipeline leakage every month.</p><p>Use this cost-of-inaction calculator: <a href="{{offer_link}}#pricing">Open calculator</a></p><p><strong>Next steps:</strong></p><ul><li>Book the 15-min triage: <a href="{{booking_link}}">Choose a slot</a></li><li>Or kick off the sprint tonight: <a href="{{stripe_link_starter}}">Start Starter Sprint</a></li></ul><p>The launch offer auto-expires {{offer_expires_at}}.</p><p>— Mariano</p>',
    'Hi {{first_name}},\n\nQuick math: when {{lead_pain}} drags, even a handful of unowned leads per day stacks into five figures of pipeline leakage every month.\n\nCost-of-inaction calculator: {{offer_link}}#pricing\n\nNext steps:\n- Book the 15-min triage: {{booking_link}}\n- Or kick off the sprint tonight: {{stripe_link_starter}}\n\nLaunch offer auto-expires {{offer_expires_at}}.\n\n— Mariano',
    24
  ),
  (
    2,
    'From “no owner in 12 min” to <3 min — here’s the playbook',
    'Routing rules + failsafes you can copy.',
    '<p>Hi {{first_name}},</p><p>Here''s the mini playbook we used to get first-response under 3 minutes:</p><ol><li>Normalize domains nightly and suppress duplicates before routing.</li><li>Layer round-robin + territory logic with a 10-minute failsafe queue.</li><li>Alert Slack + email if a lead sits untouched for 6 minutes.</li></ol><p>You''ll get the same workflow during the sprint plus dashboards and a Loom handoff.</p><p><strong>Choose what''s next:</strong></p><ul><li>Book the evening triage: <a href="{{booking_link}}">Schedule</a></li><li>Start the Starter Sprint: <a href="{{stripe_link_starter}}">Checkout</a></li><li>Need attribution cleanup too? <a href="{{stripe_link_pro}}">Go Pro</a></li></ul><p>Launch pricing ends {{offer_expires_at}}.</p><p>— Mariano</p>',
    'Hi {{first_name}},\n\nHere''s the mini playbook we used to get first-response under 3 minutes:\n1. Normalize domains nightly and suppress duplicates before routing.\n2. Layer round-robin + territory logic with a 10-minute failsafe queue.\n3. Alert Slack + email if a lead sits untouched for 6 minutes.\n\nYou''ll get the same workflow during the sprint plus dashboards and a Loom handoff.\n\nChoose what''s next:\n- Book the evening triage: {{booking_link}}\n- Start the Starter Sprint: {{stripe_link_starter}}\n- Need attribution cleanup too? Go Pro: {{stripe_link_pro}}\n\nLaunch pricing ends {{offer_expires_at}}.\n\n— Mariano',
    48
  ),
  (
    3,
    'Will this break our CRM? Who maintains it after?',
    'Short answers on risk, access, and handoff.',
    '<p>Hi {{first_name}},</p><p>You asked great questions about risk, so here''s the quick sheet:</p><ul><li><strong>Access:</strong> Temporary admin only. Permissions logged and revoked at handoff.</li><li><strong>Rollbacks:</strong> Every automation change has a one-click restore plan.</li><li><strong>Data safety:</strong> Exports stored in encrypted Supabase storage and wiped after delivery.</li><li><strong>Handoff:</strong> Loom walkthroughs + written SOPs for your ops team.</li><li><strong>Support:</strong> 30-day warranty and optional Growth + Hygiene subscription.</li></ul><p>Book your slot: <a href="{{booking_link}}">15-min triage</a><br/>Or start the sprint now: <a href="{{stripe_link_starter}}">Starter Sprint</a></p><p>Reminder: your launch offer expires {{offer_expires_at}}.</p><p>— Mariano</p>',
    'Hi {{first_name}},\n\nYou asked great questions about risk, so here''s the quick sheet:\n- Access: Temporary admin only. Permissions logged and revoked at handoff.\n- Rollbacks: Every automation change has a one-click restore plan.\n- Data safety: Exports stored in encrypted Supabase storage and wiped after delivery.\n- Handoff: Loom walkthroughs + written SOPs for your ops team.\n- Support: 30-day warranty and optional Growth + Hygiene subscription.\n\nBook your slot: {{booking_link}}\nStart the sprint now: {{stripe_link_starter}}\n\nReminder: your launch offer expires {{offer_expires_at}}.\n\n— Mariano',
    72
  ),
  (
    4,
    'Last 24 hours for the launch offer',
    'After this, standard pricing applies automatically.',
    '<p>Hi {{first_name}},</p><p>This is the last reminder—your launch offer token expires {{offer_expires_at}}. After that, Starter returns to $1,750 and Pro to $3,400.</p><p><strong>Choose your path:</strong></p><ul><li>Book the 15-min triage tonight: <a href="{{booking_link}}">Lock a time</a></li><li>Start Starter Sprint before expiry: <a href="{{stripe_link_starter}}">Checkout</a></li><li>Go straight to Pro (includes Growth month 1): <a href="{{stripe_link_pro}}">Upgrade</a></li></ul><p>If you''re not moving forward, hit unsubscribe and I''ll close the loop.</p><p>— Mariano</p>',
    'Hi {{first_name}},\n\nThis is the last reminder—your launch offer token expires {{offer_expires_at}}. After that, Starter returns to $1,750 and Pro to $3,400.\n\nChoose your path:\n- Book the 15-min triage tonight: {{booking_link}}\n- Start Starter Sprint before expiry: {{stripe_link_starter}}\n- Go straight to Pro (includes Growth month 1): {{stripe_link_pro}}\n\nIf you''re not moving forward, hit unsubscribe and I''ll close the loop.\n\n— Mariano',
    96
  )
  on conflict (step) do update set subject = excluded.subject, preheader = excluded.preheader, html = excluded.html, text_version = excluded.text_version, delay_hours = excluded.delay_hours;
