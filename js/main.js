/**
 * Main JavaScript for Kantor Notaris & PPAT Lies Setyorini
 * Author: Notaris Lies Setyorini
 * Version: 1.0
 */

// ===== DOM READY =====
document.addEventListener('DOMContentLoaded', function() {

    // ===== MOBILE NAV TOGGLE =====
    const navToggle = document.getElementById('nav-toggle');
    const nav = document.getElementById('nav');
    const navLinks = document.querySelectorAll('.nav__link');

    if (navToggle) {
        navToggle.addEventListener('click', function() {
            nav.classList.toggle('show');
            const icon = navToggle.querySelector('i');
            if (nav.classList.contains('show')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Tutup nav saat link diklik
    navLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            nav.classList.remove('show');
            if (navToggle) {
                const icon = navToggle.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
    });

    // ===== HEADER SCROLL EFFECT =====
    const header = document.getElementById('header');

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 50) {
            header.classList.add('header--scrolled');
        } else {
            header.classList.remove('header--scrolled');
        }
    });

    // ===== ACTIVE NAV LINK ON SCROLL =====
    const sections = document.querySelectorAll('section[id]');

    function updateActiveNav() {
        const scrollPos = window.pageYOffset + 150;
        sections.forEach(function(section) {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(function(link) {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav);

    // ===== ARTICLE FILTER =====
    const filterBtns = document.querySelectorAll('.filter-btn');
    const articleCards = document.querySelectorAll('.article-card');

    window.filterArticles = function(category) {
        articleCards.forEach(function(card) {
            if (category === 'all' || card.getAttribute('data-category') === category) {
                card.classList.remove('hide');
                card.style.animation = 'none';
                card.offsetHeight; // trigger reflow
                card.style.animation = 'fadeInUp 0.5s ease forwards';
            } else {
                card.classList.add('hide');
            }
        });
        filterBtns.forEach(function(btn) {
            btn.classList.remove('active');
            if (btn.getAttribute('data-filter') === category) {
                btn.classList.add('active');
            }
        });
    };

    filterBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            const category = this.getAttribute('data-filter');
            window.filterArticles(category);
        });
    });

    // ===== ARTICLE MODAL =====
    const modal = document.getElementById('article-modal');
    const modalBody = document.getElementById('modal-body');
    const modalOverlay = document.getElementById('modal-overlay');
    const modalClose = document.getElementById('modal-close');
    const readMoreBtns = document.querySelectorAll('.btn-read-more');

    var articlesData = {
        1: {
            category: 'Pertanahan',
            date: '5 Juli 2026',
            title: 'Panduan Lengkap Balik Nama Sertifikat Tanah karena Jual Beli',
            content: [
                '<p>Proses balik nama sertifikat tanah merupakan langkah yang sangat penting setelah Anda melakukan transaksi jual beli tanah. Tanpa balik nama, kepemilikan hukum atas tanah tersebut masih atas nama penjual, sehingga dapat menimbulkan masalah di kemudian hari.</p>',
                '<h3>Apa Itu Balik Nama Sertifikat?</h3>',
                '<p>Balik nama sertifikat atau peralihan hak atas tanah adalah proses pencatatan perubahan kepemilikan tanah dari penjual kepada pembeli yang didaftarkan di Kantor Pertanahan setempat. Proses ini menghasilkan sertifikat tanah baru atas nama pembeli.</p>',
                '<h3>Syarat-Syarat yang Diperlukan</h3>',
                '<ul>',
                '<li><strong>Akta Jual Beli (AJB)</strong> &mdash; Dibuat oleh PPAT yang berwenang</li>',
                '<li><strong>KTP dan Kartu Keluarga</strong> &mdash; Penjual dan pembeli</li>',
                '<li><strong>Sertifikat Tanah Asli</strong> &mdash; Sertifikat induk yang masih atas nama penjual</li>',
                '<li><strong>Bukti Pelunasan PBB</strong> &mdash; Tahun berjalan</li>',
                '<li><strong>Bukti Pembayaran BPHTB</strong> &mdash; Bea Perolehan Hak atas Tanah dan Bangunan</li>',
                '<li><strong>Surat Setoran PPh</strong> &mdash; Pajak Penghasilan final penjual</li>',
                '<li><strong>Surat Kuasa Membebankan Hak Tanggungan (SKMHT)</strong> &mdash; Jika pembelian melalui KPR</li>',
                '</ul>',
                '<h3>Prosedur Balik Nama</h3>',
                '<ol>',
                '<li><strong>Pembuatan AJB di PPAT</strong> &mdash; Penjual dan pembeli hadir di hadapan PPAT untuk menandatangani Akta Jual Beli</li>',
                '<li><strong>Pengecekan Sertifikat</strong> &mdash; PPAT melakukan pengecekan keaslian dan status sertifikat di Kantor Pertanahan</li>',
                '<li><strong>Pembayaran Pajak</strong> &mdash; PPh (penjual) dan BPHTB (pembeli) dibayarkan</li>',
                '<li><strong>Pendaftaran ke BPN</strong> &mdash; AJB dan dokumen pendukung didaftarkan ke Kantor Pertanahan</li>',
                '<li><strong>Penerbitan Sertifikat Baru</strong> &mdash; Proses di BPN memakan waktu sekitar 2-4 minggu kerja</li>',
                '</ol>',
                '<h3>Biaya yang Perlu Diperhitungkan</h3>',
                '<ul>',
                '<li>Honorarium PPAT (berdasarkan NJOP tanah)</li>',
                '<li>BPHTB (5% dari NJOP setelah dikurangi NJOPTKP)</li>',
                '<li>PPh Final (2.5% dari NJOP)</li>',
                '<li>Biaya pendaftaran di BPN</li>',
                '<li>Biaya pengukuran dan pemeriksaan tanah</li>',
                '</ul>',
                '<div class="modal-softsell">',
                '<p><i class="fas fa-quote-left"></i> Setiap proses peralihan hak atas tanah memerlukan ketelitian dan pemahaman hukum yang baik. Jika Anda membutuhkan bantuan atau konsultasi lebih lanjut terkait balik nama sertifikat tanah atau dokumen pertanahan lainnya, jangan ragu untuk berkonsultasi dengan Notaris/PPAT terpercaya di wilayah Anda. <i class="fas fa-quote-right"></i></p>',
                '</div>'
            ].join('')
        },
        2: {
            category: 'Hukum Perusahaan',
            date: '28 Juni 2026',
            title: 'Cara Mendirikan PT Perorangan: Syarat & Prosedur 2026',
            content: [
                '<p>PT Perorangan adalah badan hukum yang diperuntukkan bagi pelaku Usaha Mikro, Kecil, dan Menengah (UMKM) yang didirikan oleh satu orang saja. Konsep ini diatur dalam Peraturan Pemerintah (PP) Nomor 8 Tahun 2021 tentang Modal Dasar Perseroan dan Pendaftaran Pendirian Perseroan.</p>',
                '<h3>Apa Itu PT Perorangan?</h3>',
                '<p>PT Perorangan adalah Perseroan Terbatas yang didirikan oleh satu orang Warga Negara Indonesia dengan modal dasar berdasarkan keputusan pendiri. Berbeda dengan PT biasa yang memerlukan minimal dua orang pendiri, PT Perorangan cukup dengan satu orang.</p>',
                '<h3>Syarat Pendirian PT Perorangan</h3>',
                '<ul>',
                '<li><strong>Pendiri</strong> &mdash; Warga Negara Indonesia, minimal 1 orang</li>',
                '<li><strong>Modal Dasar</strong> &mdash; Minimal Rp 10.000.000 (sepuluh juta rupiah), kecuali untuk usaha tertentu yang diatur khusus</li>',
                '<li><strong>Modal Disetor</strong> &mdash; Minimal 25% dari modal dasar</li>',
                '<li><strong>Nama Perseroan</strong> &mdash; Belum dipakai oleh PT lain, diakhiri dengan kata "Perorangan"</li>',
                '<li><strong>Kegiatan Usaha</strong> &mdash; Sesuai dengan Klasifikasi Baku Lapangan Usaha Indonesia (KBLI)</li>',
                '</ul>',
                '<h3>Langkah-Langkah Pendirian</h3>',
                '<ol>',
                '<li><strong>Siapkan Dokumen</strong> &mdash; KTP, NPWP, dan dokumen pendukung lainnya</li>',
                '<li><strong>Pembuatan Akta Pendirian</strong> &mdash; Dibuat oleh Notaris dalam bahasa Indonesia</li>',
                '<li><strong>Pengesahan Menteri Hukum dan HAM</strong> &mdash; Melalui sistem AHU Online</li>',
                '<li><strong>Pendaftaran NPWP Badan</strong> &mdash; Di Kantor Pelayanan Pajak</li>',
                '<li><strong>Pengurusan Izin Usaha</strong> &mdash; Melalui OSS-RBA</li>',
                '<li><strong>Penerbitan NIB</strong> &mdash; Nomor Induk Berusaha</li>',
                '</ol>',
                '<h3>Keuntungan PT Perorangan</h3>',
                '<ul>',
                '<li>Tanggung jawab terbatas (separatis aset pribadi dan perusahaan)</li>',
                '<li>Proses pendirian lebih sederhana daripada PT biasa</li>',
                '<li>Biaya lebih terjangkau</li>',
                '<li>Memiliki kepastian hukum sebagai badan hukum</li>',
                '</ul>',
                '<div class="modal-softsell">',
                '<p><i class="fas fa-quote-left"></i> Pendirian PT Perorangan yang benar memerlukan pemahaman hukum yang memadai agar tidak menimbulkan masalah di kemudian hari. Untuk konsultasi dan bantuan pendirian PT Perorangan, silakan hubungi Notaris terpercaya di kota Anda. <i class="fas fa-quote-right"></i></p>',
                '</div>'
            ].join('')
        },
        3: {
            category: 'Kenotarisan',
            date: '20 Juni 2026',
            title: 'Apa Itu Akta Notaris? Jenis, Fungsi, dan Kekuatan Hukumnya',
            content: [
                '<p>Akta notaris merupakan salah satu produk hukum yang paling sering ditemui dalam kehidupan sehari-hari, terutama dalam transaksi bisnis, properti, dan berbagai perjanjian. Namun tidak semua orang memahami apa sebenarnya akta notaris itu dan mengapa keberadaannya sangat penting.</p>',
                '<h3>Pengertian Akta Notaris</h3>',
                '<p>Akta notaris adalah akta otentik yang dibuat oleh atau di hadapan notaris menurut bentuk dan tata cara yang ditetapkan dalam Undang-Undang Nomor 2 Tahun 2014 tentang Perubahan Atas Undang-Undang Nomor 30 Tahun 2004 tentang Jabatan Notaris. Akta notaris memiliki kekuatan pembuktian yang sempurna (volledig bewijskracht).</p>',
                '<h3>Jenis-Jenis Akta Notaris</h3>',
                '<ul>',
                '<li><strong>Akta Relaas (Berita Acara)</strong> &mdash; Akta yang dibuat oleh notaris yang memuat uraian tentang apa yang dilihat, didengar, dan disaksikan notaris dalam suatu peristiwa atau tindakan hukum. Contoh: Akta RUPS, Akta Pemberitahuan, Berita Acara Rapat.</li>',
                '<li><strong>Akta Partij</strong> &mdash; Akta yang dibuat di hadapan notaris yang memuat perbuatan, perjanjian, atau ketetapan yang dilakukan oleh para pihak. Contoh: Akta Jual Beli, Akta Pendirian PT, Akta Perjanjian Kawin.</li>',
                '</ul>',
                '<h3>Fungsi Akta Notaris</h3>',
                '<ul>',
                '<li><strong>Fungsi Formil</strong> &mdash; Memenuhi syarat sahnya suatu perbuatan hukum tertentu (seperti pendirian PT)</li>',
                '<li><strong>Fungsi Pembuktian</strong> &mdash; Sebagai alat bukti yang sempurna di pengadilan</li>',
                '<li><strong>Fungsi Informatif</strong> &mdash; Memberikan informasi hukum yang jelas dan pasti</li>',
                '<li><strong>Fungsi Preventif</strong> &mdash; Mencegah timbulnya sengketa di kemudian hari</li>',
                '</ul>',
                '<h3>Kekuatan Hukum Akta Notaris</h3>',
                '<ol>',
                '<li><strong>Kekuatan Pembuktian Lahiriah (Uiterlijke Bewijskracht)</strong> &mdash; Akta otentik berlaku sebagai akta otentik kecuali dibuktikan sebaliknya</li>',
                '<li><strong>Kekuatan Pembuktian Formil (Formele Bewijskracht)</strong> &mdash; Kebenaran isi akta mengenai apa yang diuraikan dan disaksikan notaris</li>',
                '<li><strong>Kekuatan Pembuktian Materiil (Materiele Bewijskracht)</strong> &mdash; Kebenaran isi akta mengenai keterangan para pihak yang diberikan di hadapan notaris</li>',
                '</ol>',
                '<div class="modal-softsell">',
                '<p><i class="fas fa-quote-left"></i> Pembuatan akta notaris memerlukan kehati-hatian dan pemahaman hukum yang mendalam. Pastikan Anda berkonsultasi dengan Notaris profesional untuk setiap kebutuhan akta Anda. <i class="fas fa-quote-right"></i></p>',
                '</div>'
            ].join('')
        },
        4: {
            category: 'Pertanahan',
            date: '15 Juni 2026',
            title: 'Perbedaan Hak Milik, HGB, dan Hak Pakai atas Tanah',
            content: [
                '<p>Dalam hukum pertanahan Indonesia, terdapat berbagai jenis hak atas tanah yang diatur dalam Undang-Undang Nomor 5 Tahun 1960 tentang Peraturan Dasar Pokok-Pokok Agraria (UUPA). Masing-masing hak memiliki karakteristik, jangka waktu, dan subjek yang berbeda.</p>',
                '<h3>1. Hak Milik (HM)</h3>',
                '<p><strong>Hak Milik</strong> adalah hak turun-temurun, terkuat, dan terpenuh yang dapat dipunyai orang atas tanah. Hak ini tidak memiliki batas waktu (selamanya) dan dapat beralih kepada ahli waris. Subjek Hak Milik terbatas pada Warga Negara Indonesia (WNI) dan badan hukum tertentu yang ditetapkan pemerintah.</p>',
                '<h3>2. Hak Guna Bangunan (HGB)</h3>',
                '<p><strong>Hak Guna Bangunan</strong> adalah hak untuk mendirikan dan mempunyai bangunan di atas tanah yang bukan miliknya sendiri. HGB diberikan untuk jangka waktu maksimal 30 tahun dan dapat diperpanjang 20 tahun.</p>',
                '<h3>3. Hak Pakai</h3>',
                '<p><strong>Hak Pakai</strong> adalah hak untuk menggunakan dan/atau memungut hasil dari tanah yang dikuasai langsung oleh Negara atau tanah milik orang lain.</p>',
                '<div class="modal-softsell">',
                '<p><i class="fas fa-quote-left"></i> Memahami perbedaan status tanah sangat penting sebelum Anda melakukan transaksi properti. Pastikan untuk berkonsultasi dengan Notaris/PPAT profesional untuk memastikan keabsahan dan keamanan transaksi Anda. <i class="fas fa-quote-right"></i></p>',
                '</div>'
            ].join('')
        },
        5: {
            category: 'Hukum Perusahaan',
            date: '8 Juni 2026',
            title: 'Panduan Lengkap Pendirian CV: Syarat & Prosedur Terbaru',
            content: [
                '<p>CV (Commanditaire Vennootschap) atau sering disebut Persekutuan Komanditer merupakan salah satu bentuk badan usaha yang paling populer di Indonesia, terutama untuk usaha kecil dan menengah.</p>',
                '<h3>Pengertian CV</h3>',
                '<p>CV adalah persekutuan yang didirikan oleh dua orang atau lebih dengan pembagian peran sebagai sekutu aktif (yang menjalankan perusahaan) dan sekutu pasif (yang hanya menyetor modal).</p>',
                '<h3>Syarat Pendirian CV</h3>',
                '<ul>',
                '<li><strong>Jumlah Pendiri</strong> &mdash; Minimal 2 orang (WNI)</li>',
                '<li><strong>Nama CV</strong> &mdash; Belum dipakai oleh CV lain, tidak bertentangan dengan hukum</li>',
                '<li><strong>Modal</strong> &mdash; Tidak ada ketentuan modal minimal</li>',
                '<li><strong>Kegiatan Usaha</strong> &mdash; Sesuai KBLI yang berlaku</li>',
                '</ul>',
                '<h3>Prosedur Pendirian CV</h3>',
                '<ol>',
                '<li><strong>Pembuatan Akta Pendirian</strong> &mdash; Dibuat oleh Notaris dalam bahasa Indonesia</li>',
                '<li><strong>Pengesahan Menteri Hukum</strong> &mdash; Pendaftaran akta ke Kemenkumham melalui SABU</li>',
                '<li><strong>Pendaftaran NPWP Badan</strong> &mdash; Ke Kantor Pelayanan Pajak</li>',
                '<li><strong>Pendaftaran NIB</strong> &mdash; Nomor Induk Berusaha melalui OSS-RBA</li>',
                '</ol>',
                '<div class="modal-softsell">',
                '<p><i class="fas fa-quote-left"></i> Setiap bentuk badan usaha memiliki konsekuensi hukum yang berbeda. Konsultasikan rencana bisnis Anda dengan Notaris profesional untuk menentukan struktur usaha yang paling tepat. <i class="fas fa-quote-right"></i></p>',
                '</div>'
            ].join('')
        },
        6: {
            category: 'Kenotarisan',
            date: '1 Juni 2026',
            title: 'Hibah Wasiat: Pengaturan dan Tata Cara Pembuatan Akta',
            content: [
                '<p>Hibah wasiat atau testament (wasiat) adalah pemberian harta yang akan berlaku setelah pewaris meninggal dunia. Berbeda dengan hibah biasa yang berlaku saat pemberi masih hidup, hibah wasiat baru efektif setelah pemberi wasiat (testator) meninggal dunia.</p>',
                '<h3>Dasar Hukum</h3>',
                '<p>Hibah wasiat diatur dalam Kitab Undang-Undang Hukum Perdata Buku II tentang Kebendaan, khususnya Pasal 874-1022.</p>',
                '<h3>Syarat Sah Hibah Wasiat</h3>',
                '<ul>',
                '<li><strong>Pemberi Wasiat (Testator)</strong> &mdash; Cakap hukum, minimal 18 tahun atau sudah menikah, berakal sehat</li>',
                '<li><strong>Penerima Wasiat</strong> &mdash; Orang yang ditunjuk, bisa perorangan atau badan hukum</li>',
                '<li><strong>Harta yang Diwasiatkan</strong> &mdash; Milik pemberi wasiat, dapat dialihkan, maksimal 1/3 dari harta warisan</li>',
                '</ul>',
                '<h3>Prosedur Pembuatan Akta Wasiat</h3>',
                '<ol>',
                '<li>Konsultasi dengan Notaris &mdash; Menentukan jenis wasiat yang akan dibuat</li>',
                '<li>Penyampaian Kehendak &mdash; Testator menyampaikan isi wasiat secara jelas</li>',
                '<li>Pembuatan Akta &mdash; Notaris membuat akta wasiat sesuai dengan kehendak testator</li>',
                '<li>Pembacaan dan Penandatanganan &mdash; Akta dibacakan dan ditandatangani bersama</li>',
                '</ol>',
                '<div class="modal-softsell">',
                '<p><i class="fas fa-quote-left"></i> Perencanaan waris yang baik dapat mencegah sengketa di kemudian hari. Konsultasikan rencana wasiat Anda dengan Notaris profesional untuk memastikan perlindungan hukum bagi keluarga yang Anda cintai. <i class="fas fa-quote-right"></i></p>',
                '</div>'
            ].join('')
        }
    };

    // Open modal
    readMoreBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            var articleId = this.getAttribute('data-article');
            var article = articlesData[articleId];
            if (article) {
                var html = '<span class="modal-article-category">' + article.category + '</span>';
                html += '<span class="modal-article-date"><i class="far fa-calendar-alt"></i> ' + article.date + '</span>';
                html += '<h2>' + article.title + '</h2>';
                html += article.content;
                modalBody.innerHTML = html;
                modal.classList.add('open');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    // Close modal
    function closeModal() {
        modal.classList.remove('open');
        document.body.style.overflow = '';
    }

    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    if (modalOverlay) {
        modalOverlay.addEventListener('click', closeModal);
    }

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('open')) {
            closeModal();
        }
    });

    // ===== FAQ ACCORDION =====
    var faqItems = document.querySelectorAll('.faq__item');

    faqItems.forEach(function(item) {
        var question = item.querySelector('.faq__question');
        question.addEventListener('click', function() {
            var isActive = item.classList.contains('active');
            faqItems.forEach(function(otherItem) {
                otherItem.classList.remove('active');
            });
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // ===== NEWSLETTER FORM =====
    var newsletterForm = document.getElementById('newsletter-form');
    var newsletterSuccess = document.getElementById('newsletter-success');
    var newsletterEmail = document.getElementById('newsletter-email');

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            var email = newsletterEmail.value.trim();
            if (email) {
                newsletterForm.style.display = 'none';
                newsletterSuccess.classList.add('show');
            }
        });
    }

    // ===== BACK TO TOP BUTTON =====
    var backToTop = document.getElementById('back-to-top');

    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 400) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });

    if (backToTop) {
        backToTop.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
    var animateElements = document.querySelectorAll('.about__stat-card, .service-card, .article-card, .faq__item, .contact__card');

    if ('IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        animateElements.forEach(function(el) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    } else {
        animateElements.forEach(function(el) {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        });
    }

});