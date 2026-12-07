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

</script>

<svelte:head>
    <title>Vlogs | Techfluences</title>
    <meta name="description" content="vlogging experiences & life!!" />
</svelte:head>

<main class="vlogs-page">
    <div class="vlogs-content">
        <header class="top-bubble">
            <div class="bubble-header">
                <div class="brand">
                    <a href="/" class="brand-home">
                        <div class="brand-icon">✳</div>
                        <div>
                            <h1>techfluences</h1>
                        </div>
                    </a>

                    <div class="brand-subtitle">
                        <p>adishree's blog →</p>
                        <a href="https://dasadishree.me" target="_blank" rel="noopener noreferrer">
                            see my personal site
                        </a>
                    </div>
                </div>
            </div>
        </header>

        <div class="vlogs-layout">
            <aside class="sidebar">
                <div class="sidebar-content">
                    <img
                        class="swirl-image"
                        src="/images/background/vlogs-swirl.png"
                        alt=""
                    />
                    <h1>vlogs about life and sidequests<span>✳</span></h1>
                    <p class="subtitle">day-in-the-lifes, adventures, etc!</p>
                    
                    <div class="sidebar-socials">
                        <p>FIND ME ONLINE</p>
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
                        <h2>vlogs & reels</h2>
                    </div>
                </div>

                <div class="reels-grid">
                    <a class="reel-card" href="https://www.instagram.com/techfluences/reel/DgSyN7Zymi5/" target="_blank" rel="noreferrer">
                        <img src="/images/reels/1.png" alt="reel 1"/>
                        <span class="reel-play">▶</span>
                    </a>
                    <a class="reel-card" href="https://www.instagram.com/techfluences/reel/DgQGqkYy9Qw/" target="_blank" rel="noreferrer">
                        <img src="/images/reels/2.png" alt="reel 2"/>
                        <span class="reel-play">▶</span>
                    </a>
                    <a class="reel-card" href="https://www.instagram.com/techfluences/reel/DgNlT2RyydK/" target="_blank" rel="noreferrer">
                        <img src="/images/reels/3.png" alt="reel 3"/>
                        <span class="reel-play">▶</span>
                    </a>
                    <a class="reel-card" href="https://www.instagram.com/techfluences/reel/DgLsbBsyrUW/" target="_blank" rel="noreferrer">
                        <img src="/images/reels/4.png" alt="reel 4"/>
                        <span class="reel-play">▶</span>
                    </a>
                    <a class="reel-card" href="https://www.instagram.com/techfluences/reel/DfItDr8SKJY/" target="_blank" rel="noreferrer">
                        <img src="/images/reels/5.png" alt="reel 5"/>
                        <span class="reel-play">▶</span>
                    </a>
                    <a class="reel-card" href="https://www.instagram.com/techfluences/reel/DdLA2aEOKvN/" target="_blank" rel="noreferrer">
                        <img src="/images/reels/6.png" alt="reel 6"/>
                        <span class="reel-play">▶</span>
                    </a>
                    <a class="reel-card" href="https://www.instagram.com/techfluences/reel/DU3Y7bBkZbz/" target="_blank" rel="noreferrer">
                        <img src="/images/reels/7.png" alt="reel 7"/>
                        <span class="reel-play">▶</span>
                    </a>
                    <a class="reel-card" href="https://www.instagram.com/techfluences/reel/DTg06J6iV0H/" target="_blank" rel="noreferrer">
                        <img src="/images/reels/8.png" alt="reel 8"/>
                        <span class="reel-play">▶</span>
                    </a>
                </div>

                <a
                    class="see-more"
                    href="https://www.instagram.com/techfluences/"
                    target="_blank"
                    rel="noreferrer"
                >
                    see more on instagram ↗
                </a>
            </section>
        </div>
    </div>
</main>