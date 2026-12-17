/* EBA ana sayfasındaki duyuru penceresini video penceresine dönüştürür. */
(() => {
    function initialize() {
        const modal = document.getElementById('announcementModal');
        if (!modal || modal.dataset.videoReady === '2') return;
        modal.dataset.videoReady = '2';
        const key = 'ulkemyanimda-tanitim-bir-daha-gosterme';
        const url = 'https://ulkemyanimda.github.io/duyuru/tan%C4%B1t%C4%B1m%20videosu.mp4';
        const style = document.createElement('style');
        style.textContent = `
            #announcementModal .modal-dialog { width:calc(100% - 24px); max-width:900px; margin:12px auto; min-height:calc(100% - 24px); display:flex; align-items:center; }
            #announcementModal .modal-content { max-height:calc(100vh - 24px); max-height:calc(100dvh - 24px); display:flex; flex-direction:column; overflow:hidden; border:0; border-radius:18px; background:#fff; }
            #announcementModal .modal-header { padding:14px 20px; flex-shrink:0; }
            #announcementModal .modal-title { font-size:clamp(17px,3vw,22px); margin:0; }
            #announcementModal .intro-video-body { min-height:0; overflow:auto; padding:0; background:#101716; }
            #announcementModal video { display:block; width:100%; height:auto; max-height:calc(100dvh - 210px); object-fit:contain; background:#101716; }
            #announcementModal .modal-footer { display:flex; flex-wrap:wrap; gap:8px; padding:12px 18px; flex-shrink:0; background:#fff; margin:0; }
            #announcementModal .intro-note { width:100%; margin:0; font-size:12px; color:#596b66; }
            #announcementModal .intro-error { color:#fff; padding:12px; margin:0; font-size:14px; }
            #announcementModal .intro-error a { color:#fff; text-decoration:underline; }
            #announcementModal .intro-dismiss { background:#146958; border-color:#146958; color:#fff; }
            #announcementModal .intro-direct { margin-right:auto; font-size:13px; color:#146958; }
        `;
        document.head.appendChild(style);
        modal.innerHTML = `
            <div class="modal-dialog modal-dialog-centered" role="document">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title" id="announcementModalLabel">Ülkem Yanımda Tanıtım Videosu</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Kapat"></button>
                    </div>
                    <div class="intro-video-body">
                        <video controls playsinline preload="metadata" aria-label="Ülkem Yanımda tanıtım videosu"></video>
                        <p class="intro-error" hidden>Video yüklenemedi. <a href="${url}" target="_blank" rel="noopener">Videoyu yeni sekmede açın.</a></p>
                    </div>
                    <div class="modal-footer">
                        <a class="intro-direct" href="${url}" target="_blank" rel="noopener">Videoyu ayrı aç ↗</a>
                        <button type="button" class="btn intro-dismiss">Bir daha gösterme</button>
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Kapat</button>
                        <p class="intro-note" role="status">“Bir daha gösterme” tercihiniz bu tarayıcıda hatırlanır.</p>
                    </div>
                </div>
            </div>`;
        const video = modal.querySelector('video');
        const note = modal.querySelector('.intro-note');
        function isHidden() {
            try { return localStorage.getItem(key) === 'true'; } catch (_) { return false; }
        }
        function loadVideo() {
            if (!video.hasAttribute('src')) { video.src = url; video.load(); }
        }
        // Kaynağı yalnızca açılış olayına bağlamayın: kod pencere açıldıktan sonra da yüklenebilir.
        if (!isHidden()) loadVideo();
        modal.addEventListener('show.bs.modal', event => {
            if (isHidden()) { event.preventDefault(); return; }
            loadVideo();
        });
        modal.addEventListener('hide.bs.modal', () => video.pause());
        video.addEventListener('error', () => { modal.querySelector('.intro-error').hidden = false; });
        modal.querySelector('.intro-dismiss').addEventListener('click', () => {
            try { localStorage.setItem(key, 'true'); }
            catch (_) { note.textContent = 'Tarayıcı tercihi kaydedemedi. Pencereyi Kapat düğmesiyle kapatabilirsiniz.'; return; }
            video.pause();
            window.bootstrap?.Modal.getInstance(modal)?.hide();
        });
        if (isHidden() && modal.classList.contains('show')) window.bootstrap?.Modal.getInstance(modal)?.hide();
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initialize, { once: true });
    else initialize();
})();
