-- Curated channel database for LaunchKit
-- ~29 verified channels across common indie founder niches

INSERT INTO public.channels (name, type, url, post_url, community_size, posting_rules, self_promo_policy, best_time_to_post, difficulty, account_requirements, source, verification_status, niche_tags) VALUES

-- Reddit: General indie/startup
('r/SideProject', 'reddit', 'https://www.reddit.com/r/SideProject/', 'https://www.reddit.com/r/SideProject/submit', 180000, 'Show your project with context about what you built and why', 'Self-promo encouraged — this is the purpose of the sub', 'Weekday mornings EST', 'easy', 'Reddit account', 'manual', 'verified', '["general", "saas", "dev-tools", "design"]'),
('r/SaaS', 'reddit', 'https://www.reddit.com/r/SaaS/', 'https://www.reddit.com/r/SaaS/submit', 45000, 'Weekly "Share your startup" thread. Standalone posts OK if they add value', 'Self-promo OK in weekly thread, standalone posts need substance', 'Weekday mornings EST', 'easy', 'Reddit account', 'manual', 'verified', '["saas", "general"]'),
('r/indiehackers', 'reddit', 'https://www.reddit.com/r/indiehackers/', 'https://www.reddit.com/r/indiehackers/submit', 25000, 'Share launches, ask questions, discuss indie business', 'Self-promo welcome with context', 'Any time', 'easy', 'Reddit account', 'manual', 'verified', '["general", "saas", "dev-tools"]'),
('r/startups', 'reddit', 'https://www.reddit.com/r/startups/', 'https://www.reddit.com/r/startups/submit', 1200000, 'Weekly threads for sharing. No standalone promo posts', 'Self-promo only in designated weekly threads', 'Weekday mornings EST', 'medium', 'Reddit account with some history', 'manual', 'verified', '["general", "saas"]'),
('r/Entrepreneur', 'reddit', 'https://www.reddit.com/r/Entrepreneur/', 'https://www.reddit.com/r/Entrepreneur/submit', 2500000, 'Share insights and lessons, not just links', 'Frame as story/lesson, not advertisement', 'Weekday mornings EST', 'medium', 'Reddit account with karma', 'manual', 'verified', '["general", "saas"]'),

-- Reddit: Dev/Tech
('r/programming', 'reddit', 'https://www.reddit.com/r/programming/', 'https://www.reddit.com/r/programming/submit', 6200000, 'Technical content only. No self-promo', 'Frame as technical insight or data analysis, never product promo', 'Weekday mornings EST', 'hard', 'Established Reddit account', 'manual', 'verified', '["dev-tools", "open-source"]'),
('r/webdev', 'reddit', 'https://www.reddit.com/r/webdev/', 'https://www.reddit.com/r/webdev/submit', 2100000, 'Technical discussions. Showoff Saturday for projects', 'Self-promo only on Showoff Saturday', 'Saturday for showoff posts', 'medium', 'Reddit account', 'manual', 'verified', '["dev-tools", "saas", "design"]'),
('r/reactjs', 'reddit', 'https://www.reddit.com/r/reactjs/', 'https://www.reddit.com/r/reactjs/submit', 400000, 'React-related content. Show off your projects', 'Self-promo OK if React-related and substantial', 'Weekdays', 'easy', 'Reddit account', 'manual', 'verified', '["dev-tools", "open-source"]'),
('r/nextjs', 'reddit', 'https://www.reddit.com/r/nextjs/', 'https://www.reddit.com/r/nextjs/submit', 120000, 'Next.js projects and discussions', 'Self-promo OK if built with Next.js', 'Any time', 'easy', 'Reddit account', 'manual', 'verified', '["dev-tools", "saas"]'),

-- Reddit: Design
('r/UI_Design', 'reddit', 'https://www.reddit.com/r/UI_Design/', 'https://www.reddit.com/r/UI_Design/submit', 120000, 'Show your work. Constructive feedback culture', 'Self-promo OK with design context', 'Any time', 'easy', 'Reddit account', 'manual', 'verified', '["design"]'),
('r/Design', 'reddit', 'https://www.reddit.com/r/Design/', 'https://www.reddit.com/r/Design/submit', 500000, 'Design discussion and showcase', 'Self-promo in weekly share thread', 'Weekdays', 'medium', 'Reddit account', 'manual', 'verified', '["design"]'),

-- Reddit: Niche
('r/chess', 'reddit', 'https://www.reddit.com/r/chess/', 'https://www.reddit.com/r/chess/', 876000, 'Chess content. Educational posts do well', 'Self-promo OK in weekly thread (Tuesdays)', 'Tuesday for self-promo', 'easy', 'Reddit account', 'manual', 'verified', '["chess", "education", "gaming"]'),
('r/personalfinance', 'reddit', 'https://www.reddit.com/r/personalfinance/', 'https://www.reddit.com/r/personalfinance/submit', 18000000, 'Financial advice and tools. Very strict moderation', 'No self-promo. Must be genuinely helpful', 'Weekdays', 'hard', 'Established Reddit account with history', 'manual', 'verified', '["fintech", "finance"]'),

-- Communities
('Indie Hackers', 'community', 'https://www.indiehackers.com/', 'https://www.indiehackers.com/new-post', 100000, 'Share launches, milestones, revenue. Community loves transparency', 'Self-promo encouraged with substance. Show revenue numbers', 'Weekday mornings', 'easy', 'Free account', 'manual', 'verified', '["general", "saas", "dev-tools"]'),
('Product Hunt', 'community', 'https://www.producthunt.com/', 'https://www.producthunt.com/posts/new', 1000000, 'Launch once. Get upvotes. Top 5 gets featured', 'One launch per product. Prepare supporters in advance', 'Tue-Thu, 12:01 AM PT', 'medium', 'Free account + maker profile', 'manual', 'verified', '["general", "saas", "dev-tools", "design"]'),
('BetaList', 'community', 'https://betalist.com/', 'https://betalist.com/submit', 50000, 'Submit beta products for exposure. Curated by editors', 'Submit and wait for approval', 'Any time (reviewed weekly)', 'easy', 'Free submission', 'manual', 'verified', '["general", "saas"]'),

-- Hacker News
('Hacker News — Show HN', 'hn', 'https://news.ycombinator.com/', 'https://news.ycombinator.com/submit', 500000, 'Show HN for new projects. Technical audience. Massive reach', 'Show HN format. Be ready to answer technical questions', 'Weekdays 9-11am ET', 'hard', 'HN account with some history', 'manual', 'verified', '["dev-tools", "saas", "open-source", "general"]'),
('Hacker News — Ask HN', 'hn', 'https://news.ycombinator.com/', 'https://news.ycombinator.com/submit', 500000, 'Ask for feedback before building. Genuine questions', 'Frame as genuine question. "Ask HN: Would you use X?"', 'Weekdays 9-11am ET', 'medium', 'HN account', 'manual', 'verified', '["general", "dev-tools", "saas"]'),

-- Twitter/X
('Twitter/X — Build in Public', 'twitter', 'https://x.com/', 'https://x.com/compose/tweet', 50000, 'Build in public. Share progress, not just launches', 'Thread format works best. Tag #buildinpublic #indiehackers', 'Weekday mornings EST', 'medium', 'X account with followers', 'manual', 'verified', '["general", "saas", "dev-tools"]'),
('Twitter/X — Dev community', 'twitter', 'https://x.com/', 'https://x.com/compose/tweet', 200000, 'Technical content. Tutorials, insights, open source', 'Share insights, not pitches. Tag #webdev #javascript', 'Weekdays', 'medium', 'X account', 'manual', 'verified', '["dev-tools", "open-source"]'),

-- Forums/Blogs
('Dev.to', 'forum', 'https://dev.to/', 'https://dev.to/new', 900000, 'Technical articles. How-I-built-it posts do well', 'Self-promo OK if framed as tutorial or case study', 'Weekday mornings', 'easy', 'Free account', 'manual', 'verified', '["dev-tools", "open-source", "saas"]'),
('Hashnode', 'forum', 'https://hashnode.com/', 'https://hashnode.com/draft', 500000, 'Developer blog platform. Cross-post your launch story', 'Self-promo OK via blog posts', 'Any time', 'easy', 'Free account', 'manual', 'verified', '["dev-tools", "open-source"]'),
('Designer News', 'forum', 'https://www.designernews.co/', 'https://www.designernews.co/submit', 30000, 'Curated design community. Higher quality bar', 'Self-promo OK with design focus', 'Weekdays', 'medium', 'Account with some history', 'manual', 'verified', '["design"]'),
('Lichess Forums', 'forum', 'https://lichess.org/forum', 'https://lichess.org/forum/general-chess-discussion', 200000, 'Chess discussion. Technical audience appreciates depth', 'Self-promo OK if chess-related and useful', 'Any time', 'medium', 'Lichess account with 10+ games', 'manual', 'verified', '["chess", "education", "gaming"]'),

-- Other discovery platforms
('r/alphaandbetausers', 'reddit', 'https://www.reddit.com/r/alphaandbetausers/', 'https://www.reddit.com/r/alphaandbetausers/submit', 30000, 'Specifically for beta testing', 'Self-promo is the whole point', 'Any time', 'easy', 'Reddit account', 'manual', 'verified', '["general", "saas", "dev-tools"]'),
('r/IMadeThis', 'reddit', 'https://www.reddit.com/r/IMadeThis/', 'https://www.reddit.com/r/IMadeThis/submit', 50000, 'Show off what you made. Any type of creation', 'Self-promo encouraged', 'Any time', 'easy', 'Reddit account', 'manual', 'verified', '["general", "design"]'),
('r/InternetIsBeautiful', 'reddit', 'https://www.reddit.com/r/InternetIsBeautiful/', 'https://www.reddit.com/r/InternetIsBeautiful/submit', 17000000, 'Cool websites and tools. Massive reach if post succeeds', 'No commercial products. Must be free and genuinely interesting', 'Weekdays', 'hard', 'Established Reddit account', 'manual', 'verified', '["general", "dev-tools"]'),
('Lobsters', 'community', 'https://lobste.rs/', 'https://lobste.rs/stories/new', 10000, 'Invite-only tech community. Very technical audience', 'Technical substance required. No marketing', 'Weekdays', 'hard', 'Invite from existing member', 'manual', 'verified', '["dev-tools", "open-source"]'),
('Uneed', 'community', 'https://www.uneed.best/', 'https://www.uneed.best/submit-tool', 20000, 'Curated tool directory. Good for SEO and discovery', 'Submit your tool for review', 'Any time', 'easy', 'Free submission', 'manual', 'verified', '["general", "saas", "dev-tools"]')

ON CONFLICT DO NOTHING;
