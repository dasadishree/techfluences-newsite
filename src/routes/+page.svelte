<script>
    const socials = [
        { name: 'Instagram', src: '/images/socials/instagram.png', icon: 'ig', url: 'https://instagram.com/techfluences' },
        { name: 'TikTok', src: '/images/socials/tiktok.webp', icon: 'tt', url: 'https://tiktok.com/@techfluences' }
    ];

    const navigation = [
        { name: 'ARCHIVE', href: '/archive', image: '/images/icons/camera.png' },
        { name: 'BLOGS', href: '/blogs', image: '/images/icons/pencil.png'},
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
                <a href="/" class="brand">
                    <div class="brand-icon">✳</div>
                    <div>
                        <h1>techfluences</h1>
                        <p>adishree's blog <span>→</span> see my personal site</p>
                    </div>
                </a>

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

            <div class="bubble-intro">
                <p class="eyebrow">about / intro</p>
                <h2>hi techfluencers!! <span>✳</span></h2>
                <p class="description">
                    Techfluences started as a youth organization to create educational tech-related content, but since then, it's turned into a more personal outlet for me to vlog and share my experiences to a digital world!
                </p>
            </div>
        </div>

        <section class="navigation">
            <div class="nav-grid">
                {#each navigation as item, i}
                <a class="nav-card card-{i + 1}" href={item.href}>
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

<style>
    .brand{
        display: flex;
        align-items: center;
        gap: 14px;
    }
    .brand-icon{
        width: 55px;
        height: 55px;
        background: #668bbd;
        border-radius: 16px;
        display: grid;
        place-items: center;
        color: white;
        font-size: 35px;
    }
    .brand h1{
        font-size: 32px;
        color: #3676a9;
        margin: 0;
        font-weight: 800;
        letter-spacing: -1.8px;
    }
    .brand p{
        color: #52799d;
        margin: 2px 0 0;
        font-size: 12px;
    }
    .brand p span{
        margin: 0 5px;
    }
    .header-note{
        font-size: 12px;
        color: #52799d;
    }
    main{
        position: relative;
        isolation: isolate;
        width: 100%;
        margin: auto;
        padding: 65px 7%;
    }
    main::before{
        content: '';
        position: absolute;
        inset: 0;
        background-image: url('/images/background/spiral.png');
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;
        opacity: 0.25;
        z-index: -1;
        pointer-events: none;
    }
    .bubble-header{
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 30px;
        padding-bottom: 28px;
        border-bottom: 1px solid #eee9e2;
    }
    .bubble-intro {
        padding-top: 28px;
    }
    .bubble-intro h2{
        font-family: "Instrument Sans", sans-serif;
        font-size: 50px;
        color: #3676a9;
        margin: 0;
        font-weight: 800;
        letter-spacing: -1.8px;
    }
    .eyebrow {
        font-size: 10px;
        letter-spacing: 2px;
        font-weight: 700;
        color: #a18d7d;
    }
    .description{
        max-width: 480px;
        line-height: 1.8;
        font-size: 14px;
        color: #81766d;
    }
    .socials{
        display: flex;
        align-items: center;
        gap: 13px;
        flex-wrap: wrap;
    }
    .socials > span{
        width: 100%;
        font-size: 9px;
        letter-spacing: 1.5px;
        color: #a18d7d;
    }
    .socials a{
        width: 35px;
        height: 35px;
        border: 1px solid #e6dcd1;
        border-radius: 50%;
        display: grid;
        place-items: center;
        font-size: 20px;
        transition: 0.2s;
    }
    .socials a img{
        width: 22px;
        height: 22px;
        object-fit: contain;
    }
    .socials a:hover{
        background: #d6e5f8;
        transform: translateY(-3px);
    }
    .socials strong{
        font-size: 12px;
    }
    .navigation{
        padding-top: 35px;
    }
    .nav-grid{
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 18px;
        margin-top: 20px;
    }
    .nav-card{
        min-height: 240px;
        padding: 22px;
        border-radius: 12px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        transition: transform 0.25s;
    }
    .nav-card:hover{
        transform: translateY(-6px) rotate(-1deg);
    }
    .card-1{ background: #d6e5f8; }
    .card-2{ background: #f4dce0; }
    .card-3{ background: #dce9d6; }
    .card-number{
        font-size: 12px;
        color: #716a64;
    }
    .card-bottom{
        display: flex;
        justify-content: space-between;
        align-items: end;
    }
    .card-bottom h3{
        font-family: "Instrument Serif", serif;
        font-size: 40px;
        font-weight: 400;
        margin: 0;
    }
    .card-bottom span{
        font-size: 11px;
    }
    .card-icon{
        width: 90px;
        height: 90px;
        object-fit: contain;
        align-self: center;
        transition: transform 0.3s ease;
    }
    .nav-card:hover .card-icon{
        animation: wiggle 0.5s ease-in-out;
    }
    .content{
        max-width: 1200px;
        margin: 0 auto;
    }
    @keyframes wiggle{
        0%, 100% { transform: rotate(0deg); }
        25% { transform: rotate(-12deg); }
        50% { transform: rotate(10deg); }
        75% { transform: rotate(-6deg); }
    }

    @media(max-width: 650px) {
        main{
            padding: 40px 6%;
        }
        .nav-grid{
            grid-template-columns: 1fr;
        }
        .nav-card{
            min-height: 170px;
        }
        .header-note{
            display: none;
        }
        .top-bubble{
            padding: 25px;
        }
        .bubble-header{
            align-items: flex-start;
            flex-direction: column;
        }
        .bubble-intro h2{
            font-size: 36px;
        }
    }
</style>