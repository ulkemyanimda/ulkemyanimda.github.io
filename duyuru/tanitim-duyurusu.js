/* EBA web/index.html sayfasında Bootstrap ve duyuru penceresinden sonra yüklenir. */
(() => {
    const modal = document.getElementById('announcementModal');
    if (!modal || modal.dataset.videoReady) return;
    const poster = modal.querySelector('img[src="https://ulkemyanimda.github.io/duyuru/afis.jpg"]');
    if (!poster) return;
    modal.dataset.videoReady = 'true';
    const key = 'ulkemyanimda-tanitim-bir-daha-gosterme';
    const video = document.createElement('video');
    video.controls = true;
    video.playsInline = true;
    video.preload = 'none';
    video.setAttribute('aria-label', 'Ülkem Yanımda tanıtım videosu');
    video.style.cssText = 'display:block;width:100%;max-height:65vh;background:#000;border-radius:6px;';
    const source = document.createElement('source');
    source.type = 'video/mp4';
    video.appendChild(source);
    const fallback = document.createElement('a');
    fallback.href = 'https://ulkemyanimda.github.io/duyuru/tan%C4%B1t%C4%B1m%20videosu.mp4';
    fallback.textContent = 'Tanıtım videosunu aç';
    video.appendChild(fallback);
    (poster.closest('a') || poster).replaceWith(video);
    const title = modal.querySelector('.modal-title');
    if (title) title.textContent = 'Ülkem Yanımda Tanıtım Videosu';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn btn-primary';
    button.textContent = 'Bir daha gösterme';
    const note = document.createElement('p');
    note.className = 'small text-muted mb-0 w-100';
    note.setAttribute('role', 'status');
    note.textContent = 'Tercihiniz bu tarayıcıda hatırlanır.';
    const footer = modal.querySelector('.modal-footer');
    footer.prepend(button);
    footer.appendChild(note);
    modal.addEventListener('show.bs.modal', event => {
        let hidden = false;
        try { hidden = localStorage.getItem(key) === 'true'; } catch (_) {}
        if (hidden) { event.preventDefault(); return; }
        if (!source.hasAttribute('src')) { source.src = fallback.href; video.load(); }
    });
    modal.addEventListener('hide.bs.modal', () => video.pause());
    button.addEventListener('click', () => {
        try { localStorage.setItem(key, 'true'); }
        catch (_) { note.textContent = 'Tercih kaydedilemedi. Tarayıcı depolama iznini kontrol edebilirsiniz.'; }
        bootstrap.Modal.getInstance(modal)?.hide();
    });
})();
