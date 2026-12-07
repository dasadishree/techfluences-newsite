<script>
    import './page.css';

    const socials = [
        {
            name: 'Instagram',
            src: '/images/socials/instagram.png',
            url: 'https://instagram.com/techfluences'
        },
        {
            name: 'TikTok',
            src: '/images/socials/tiktok.webp',
            url: 'https://tiktok.com/@techfluences'
        }
    ];

    //placeholder until i do instagrmas thing
    const reels = Array.from({ length: 12 }, (_, i) => ({
        id: i + 1,
        title: `reel ${String(i + 1).padStart(2, '0')}`
    }));
</script>

<svelte:head>
    <title>Vlogs | Techfluences</title>
    <meta name="description" content="vlogging experiences & life!!" />
</svelte:head>

<main class="vlogs-page">
    <aside class="sidebar">
        <a href="/" class="back-link">← back home</a>
        <div class="sidebar-content">
            <p class="eyebrow">TECHFLUENCES / 03</p>
            <h1>vlogs about life and sidequests<span>✳</span></h1>
            <p class="subtitle">day-in-the-lifes, etc!</p>
            <div class="swirl">
                <div class="swirl-inner"></div>
                <span>✳</span>
            </div>
            <div class="sidebar-socials">
                <p>FIND ME ELSEWHERE</p>
                {#each socials as social}
                    <a href={social.url} target="_blank" rel="noreferrer">
                        <img src={social.src} alt=""/>
                        <span>{social.name}</span>
                        <span class="arrow">↗</span>
                    </a>
                {/each}
                <strong>@techfluences</strong>
            </div>
        </div>

        <p class="sidebar-footer">adishree das - techfluences</p>
    </aside>

    <section class="reels-section">
        <div class="reels-heading">
            <div>
                <p></p>
                <h2>vlogs & reels<span>✳</span></h2>
            </div>
            <span class="reels-count">12 VIDEOS</span>
        </div>

        <div class="reels-grid">
            {#each reels as reel}
                <article class="reel-card">
                    <div class="reel-placeholder>
                        <span class="play-icon">▶</span>
                        <span class="reel-label">{reel.title}</span>
                    </div>
                </article>
            {/each}
        </div>
    </section>
</main>