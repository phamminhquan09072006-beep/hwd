document.addEventListener('DOMContentLoaded', () => {
    const letterCover = document.getElementById('letter-cover');
    const openBtn = document.getElementById('open-letter-btn');
    const messagePaper = document.getElementById('message-paper');
    const effectArea = document.getElementById('effect-area');

    // Mảng emoji cho các hiệu ứng
    const heartEmojis = ['💖', '💕', '💗', '❤️']; // Giai đoạn 1: Trái tim
    const birdEmojis = ['🐦', '🕊️', '🦢', '🦋']; // Giai đoạn 2: Chim bay
    const tulipEmoji = '🌷'; // Giai đoạn 2: Hoa tulip rơi

    let heartInterval;
    let effectInterval;

    // --- Hàm tạo và thả một phần tử hiệu ứng ---
    function createEffect(emoji, className, interval) {
        const object = document.createElement('span');
        object.textContent = emoji;
        object.classList.add(className);

        // Vị trí xuất hiện ngẫu nhiên
        object.style.left = Math.random() * 100 + 'vw';
        
        // Thời gian animation ngẫu nhiên để tạo sự tự nhiên
        object.style.animationDuration = Math.random() * 3 + interval + 's'; 
        object.style.animationDelay = Math.random() * 0.5 + 's';
        
        effectArea.appendChild(object);

        // Xóa phần tử sau khi animation kết thúc
        object.addEventListener('animationend', () => {
            object.remove();
        });
    }

    // --- Giai đoạn 1: Hiệu ứng Trái tim rơi ban đầu ---
    function startHeartFall() {
        heartInterval = setInterval(() => {
            const randomHeart = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            createEffect(randomHeart, 'heart-fall', 5); // Thả trái tim, thời gian 5-8s
        }, 500); // Thả mỗi 0.5 giây
    }

    // --- Giai đoạn 2: Hiệu ứng Chim bay và Tulip rơi ---
    function startPostMessageEffects() {
        effectInterval = setInterval(() => {
            // Tạo Chim bay
            const randomBird = birdEmojis[Math.floor(Math.random() * birdEmojis.length)];
            createEffect(randomBird, 'bird-fly', 8); // Chim bay 8-11s

            // Tạo Hoa Tulip rơi (tần suất thấp hơn)
            if (Math.random() < 0.3) { // Tỉ lệ 30% để thả tulip
                 createEffect(tulipEmoji, 'tulip-fall', 6); // Tulip rơi 6-9s
            }
        }, 200); // Tạo hiệu ứng mới mỗi 0.2 giây
    }

    // --- Xử lý sự kiện khi nhấn nút "MỞ THƯ" ---
    openBtn.addEventListener('click', () => {
        // 1. Dừng hiệu ứng trái tim rơi
        clearInterval(heartInterval);
        
        // Xóa các trái tim đang rơi khỏi DOM
        document.querySelectorAll('.heart-fall').forEach(h => h.remove());

        // 2. Ẩn Bức thư (Letter Cover)
        letterCover.style.opacity = '0';
        
        // Sau khi chuyển đổi (fade out), thay đổi nội dung
        setTimeout(() => {
            letterCover.classList.add('hidden');
            
            // 3. Hiển thị Tờ giấy lời chúc
            messagePaper.classList.remove('hidden');
            
            // Dùng setTimeout ngắn để kích hoạt hiệu ứng CSS transition
            setTimeout(() => {
                messagePaper.classList.add('show');
            }, 50);

            // 4. Bắt đầu hiệu ứng Chim bay và Tulip rơi
            startPostMessageEffects();
        }, 1000); // Chờ 1 giây để hiệu ứng opacity hoàn thành
    });

    // Bắt đầu hiệu ứng trái tim ngay khi tải trang
    startHeartFall();
});
