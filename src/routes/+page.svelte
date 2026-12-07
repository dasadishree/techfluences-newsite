<script>
    import './page.css';

    const socials = [
        { name: 'Instagram', src: '/images/socials/instagram.png', url: 'https://instagram.com/techfluences' },
        { name: 'TikTok', src: '/images/socials/tiktok.webp', url: 'https://tiktok.com/@techfluences' }
    ];

    const navigation = [
        { name: 'ARCHIVE', href: '/archive', image: '/images/icons/camera.png' },
        { name: 'BLOGS & PICS', href: '/blogs', image: '/images/icons/pencil.png'},
        { name: 'VLOGS', href: '/vlogs', image: '/images/icons/hourglass.webp'}
    ];
</script>

<svelte:head>
    <title>Techfluences - Adishree's Blog</title>
    <meta
        name="description"
        content="Adishree's Blog - content related to tech, everyday life, high school (and eventually college), sidequests, etc"
    />
</svelte:head>

<main>
    <div class="content">
        <div class="top-bubble">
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

            <div class="bubble-intro">
                <div class="intro-copy">
                    <p class="eyebrow">about / intro</p>
                    <h2>hi techfluencers!! <span>✳</span></h2>
                    <p class="description">
                        Techfluences started as a youth organization to create educational tech-related content, but since then, it's turned into a more personal outlet for me to vlog and share my experiences to a digital world!
                    </p>
                </div>

                <div class="socials">
                    <span>find me at @techfluences on social media</span>
                    {#each socials as social}
                        <a href={social.url} target="_blank" rel="noreferrer" aria-label={social.name}>
                            <img src={social.src} alt=""/>
                        </a>
                    {/each}
                    <strong>@techfluences</strong>
                </div>
            </div>
        </div>

        <section class="navigation">
            <div class="nav-grid">
                {#each navigation as item, i}
                <a class="nav-card card-{i + 1}" href={item.href}>
                    <div class="card-bg"></div>
                    <div class="card-number">0{i+1}</div>
                    <img class="card-icon" src={item.image} alt=""/>
                    <div class="card-bottom">
                        <h3>{item.name.toLowerCase()}</h3>
                        <span>explore →</span>
                    </div>
                </a>
                {/each}
            </div>
        </section>
    </div>
</main>