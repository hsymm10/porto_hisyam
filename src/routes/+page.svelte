<script lang="ts">
	import lanyardBack from '#lib/assets/lanyard-back.svg';
	import lanyardFront from '#lib/assets/lanyard-front.svg';
	import logoHisyam from '#lib/assets/logo_hisyam.webp';
	import sertif1 from '#lib/assets/sertifikat/sertif-1.webp';
	import sertif2 from '#lib/assets/sertifikat/sertif-2.webp';
	import sertif3 from '#lib/assets/sertifikat/sertif-3.webp';
	import sertif4 from '#lib/assets/sertifikat/sertif-4.webp';
	import sertif5 from '#lib/assets/sertifikat/sertif-5.webp';
	import imgBimbelGsc from '#lib/assets/tampilan_web/ Website Company Profile GSC.webp';
	import imgBukuTamu from '#lib/assets/tampilan_web/buku tamu.webp';
	import imgEPresensi from '#lib/assets/tampilan_web/E-Presensi Sekolah.webp';
	import imgKasirCostom from '#lib/assets/tampilan_web/Kasir_costom.webp';
	import imgKeuangan from '#lib/assets/tampilan_web/keuangan.webp';
	import imgPlatformGame from '#lib/assets/tampilan_web/Platform Game Berbasis Web.webp';
	import imgPutraSundaJaya from '#lib/assets/tampilan_web/Putra Sunda Jaya.webp';
	import imgShortlinkLinkKu from '#lib/assets/tampilan_web/Shortlink LinkKu.webp';
	import imgUndanganOrganisasi from '#lib/assets/tampilan_web/Undangan_organisasi.webp';
	import img93Printing from '#lib/assets/tampilan_web/Website 93 Printing.webp';
	import imgIndahBakery from '#lib/assets/tampilan_web/Website Indah Bakery.webp';
	import imgKedaiMieMamaw from '#lib/assets/tampilan_web/Website Kedai Mie Mamaw.webp';
	import imgUicPress from '#lib/assets/tampilan_web/Website UIC Press Universitas Ibnu Chaldun.webp';
	import CraftStory from '#lib/components/CraftStory.svelte';
	import HisyamAI from '#lib/components/HisyamAI.svelte';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import {
		PolaroidLineCarousel,
		type Slide
	} from '#lib/components/ui/polaroid-line-carousel/index.js';
	import { Separator } from '#lib/components/ui/separator/index.js';
	import { gsap, REDUCED_MOTION_QUERY, registerGsap, ScrollTrigger } from '#lib/gsap.js';
	import { getLenisInstance } from '#lib/lenis.js';
	import Icon from '@iconify/svelte';
	import { onMount, tick } from 'svelte';
	import {
		siCss,
		siFigma,
		siGit,
		siGithub,
		siGo,
		siHtml5,
		siJavascript,
		siLaravel,
		siMysql,
		siNodedotjs,
		siNuxt,
		siPhp,
		siPhpmyadmin,
		siPostgresql,
		siReact,
		siSvelte,
		siTailwindcss,
		siTypescript,
		siVuedotjs
	} from 'simple-icons';
	import {
		activityTranslations,
		certificationTranslations,
		currentLang,
		projectTranslations,
		t,
		toggleLanguage
	} from '#lib/i18n.js';
	import {
		ArrowRight,
		ArrowUpRight,
		Braces,
		ChevronLeft,
		ChevronRight,
		Code2,
		Download,
		GitBranch,
		Globe,
		Image as ImageIcon,
		Mail,
		Moon,
		Pause,
		Play,
		Sun,
		Terminal,
		X
	} from '@lucide/svelte';

	let isDark = $state(false);
	let isMarqueePaused = $state(false);

	function toggleTheme() {
		isDark = !isDark;
		document.documentElement.classList.toggle('dark', isDark);
	}

	function toggleMarquee() {
		isMarqueePaused = !isMarqueePaused;
	}

	let isLanyardReady = $state(false);
	let LanyardComponent = $state<any>(null);
	let isLoaderComplete = $state(false);
	let isLoaderHidden = $state(false);
	let loadingProgress = $state(20);
	let heroEntranceTimeline: gsap.core.Timeline | undefined;

	let loaderStatusText = $derived(() => {
		if (loadingProgress < 40) return t[$currentLang].loader.fontStep;
		if (loadingProgress < 75) return t[$currentLang].loader.lanyardStep;
		if (loadingProgress < 100) return t[$currentLang].loader.renderStep;
		return t[$currentLang].loader.readyStep;
	});

	function handleLanyardLoaded() {
		if (isLanyardReady) return;
		isLanyardReady = true;
		completeLoader();
	}

	function completeLoader() {
		loadingProgress = 100;
		setTimeout(() => {
			isLoaderComplete = true;
			setTimeout(() => {
				isLoaderHidden = true;
				heroEntranceTimeline?.play();
			}, 240);
		}, 150);
	}

	onMount(() => {
		loadingProgress = 32;

		const loadLanyard = async () => {
			try {
				const mod = await import('#lib/components/Lanyard.svelte');
				LanyardComponent = mod.default;
			} catch (err) {
				console.error('Failed to load Lanyard:', err);
				handleLanyardLoaded();
			}
		};

		if (typeof window !== 'undefined') {
			if ('requestIdleCallback' in window) {
				(window as any).requestIdleCallback(loadLanyard, { timeout: 1000 });
			} else {
				setTimeout(loadLanyard, 100);
			}
		}

		document.fonts?.ready?.then(() => {
			if (loadingProgress < 50) loadingProgress = 50;
		});

		if (document.readyState === 'complete') {
			if (loadingProgress < 70) loadingProgress = 70;
		} else {
			window.addEventListener('load', () => {
				if (loadingProgress < 70) loadingProgress = 70;
			});
		}

		const progressInterval = setInterval(() => {
			if (loadingProgress < 88 && !isLanyardReady) {
				loadingProgress += 3;
			} else if (isLanyardReady) {
				clearInterval(progressInterval);
			}
		}, 140);

		// Safety fallback timeout to ensure the UI is never permanently blocked
		const safetyTimeout = setTimeout(() => {
			if (!isLanyardReady) {
				handleLanyardLoaded();
			}
		}, 1200);

		return () => {
			clearInterval(progressInterval);
			clearTimeout(safetyTimeout);
		};
	});

	$effect(() => {
		if (typeof document === 'undefined') return;

		if (!isLoaderHidden) {
			const lenis = getLenisInstance();
			lenis?.stop();

			document.documentElement.style.overflow = 'hidden';
			document.body.style.overflow = 'hidden';

			return () => {
				document.documentElement.style.removeProperty('overflow');
				document.documentElement.style.removeProperty('height');
				document.documentElement.style.removeProperty('overscroll-behavior');
				document.body.style.removeProperty('overflow');
				document.body.style.removeProperty('height');
				document.body.style.removeProperty('overscroll-behavior');

				const l = getLenisInstance();
				l?.start();
				ScrollTrigger.refresh();
			};
		} else {
			document.documentElement.style.removeProperty('overflow');
			document.documentElement.style.removeProperty('height');
			document.documentElement.style.removeProperty('overscroll-behavior');
			document.body.style.removeProperty('overflow');
			document.body.style.removeProperty('height');
			document.body.style.removeProperty('overscroll-behavior');

			const l = getLenisInstance();
			l?.start();
			ScrollTrigger.refresh();
		}
	});

	const skills = [
		{ name: 'HTML5', icon: siHtml5 },
		{ name: 'CSS', icon: siCss },
		{ name: 'JavaScript', icon: siJavascript },
		{ name: 'TypeScript', icon: siTypescript },
		{ name: 'PHP', icon: siPhp },
		{ name: 'Golang', icon: siGo },
		{ name: 'Laravel', icon: siLaravel },
		{ name: 'Vue.js', icon: siVuedotjs },
		{ name: 'Nuxt', icon: siNuxt },
		{ name: 'React', icon: siReact },
		{ name: 'Svelte', icon: siSvelte },
		{ name: 'Node.js', icon: siNodedotjs },
		{ name: 'Tailwind CSS', icon: siTailwindcss },
		{ name: 'PostgreSQL', icon: siPostgresql },
		{ name: 'MySQL', icon: siMysql },
		{ name: 'phpMyAdmin', icon: siPhpmyadmin },
		{ name: 'Figma', icon: siFigma },
		{ name: 'Git', icon: siGit },
		{ name: 'GitHub', icon: siGithub }
	];

	type Project = {
		id: string;
		role: string;
		title: string;
		description: string;
		tags: string[];
		url?: string;
		linkLabel?: string;
		image?: string;
		previewBg: string;
	};

	type DisplayProject = Project & {
		linkLabel: string | undefined;
	};

	const rawProjects: Project[] = [
		{
			id: 'uic-press',
			role: 'Project Manager',
			title: 'Website UIC Press Universitas Ibnu Chaldun',
			description:
				'Memimpin pembangunan website UIC Press mulai dari analisis kebutuhan hingga implementasi. Mengoordinasikan tim dalam membangun Dashboard Admin, manajemen buku dan penulis, unggah berkas, serta pengaturan website.',
			tags: ['Project Management', 'Admin Dashboard', 'CMS'],
			url: 'https://github.com/H2SN-Aksara-Kode/uic_press_ibnu_chaldun',
			linkLabel: 'View Repository',
			image: imgUicPress,
			previewBg: 'bg-secondary'
		},
		{
			id: 'e-presensi-sekolah',
			role: 'Full Stack Web Developer',
			title: 'E-Presensi Sekolah',
			description:
				'Membangun sistem presensi sekolah berbasis web dengan empat hak akses pengguna. Sistem dilengkapi fitur presensi melalui smartphone, manajemen pengguna, dan sinkronisasi data secara real-time.',
			tags: ['Full Stack', 'Real-time', 'Multi-Role', 'Mobile Web'],
			url: 'https://github.com/hsymm10/sistem_e_presensi',
			linkLabel: 'View Repository',
			image: imgEPresensi,
			previewBg: 'bg-accent'
		},
		{
			id: 'company-profile-gsc',
			role: 'Frontend Web Developer',
			title: 'Website Company Profile GSC',
			description:
				'Membangun website company profile yang responsif sebagai media promosi digital Bimbingan Belajar GSC.',
			tags: ['Frontend', 'Responsive', 'Company Profile'],
			url: 'https://github.com/hsymm10/Bimbel-GSC',
			linkLabel: 'View Repository',
			image: imgBimbelGsc,
			previewBg: 'bg-accent'
		},
		{
			id: 'kedai-mie-mamaw',
			role: 'Frontend Web Developer',
			title: 'Website Kedai Mie Mamaw',
			description:
				'Membangun website menu digital yang terintegrasi dengan WhatsApp untuk memudahkan proses pemesanan pelanggan.',
			tags: ['Frontend', 'Digital Menu', 'WhatsApp Integration'],
			url: 'https://github.com/hsymm10/Kedai_MAMAW',
			linkLabel: 'View Repository',
			image: imgKedaiMieMamaw,
			previewBg: 'bg-neo-canvas'
		},
		{
			id: 'indah-bakery',
			role: 'Frontend Web Developer',
			title: 'Website Indah Bakery',
			description:
				'Membangun website company profile dan katalog produk yang dilengkapi fitur keranjang belanja serta integrasi WhatsApp.',
			tags: ['Frontend', 'Product Catalog', 'Cart', 'WhatsApp'],
			url: 'https://github.com/hsymm10/Indah-Bakery',
			linkLabel: 'View Repository',
			image: imgIndahBakery,
			previewBg: 'bg-secondary'
		},
		{
			id: '93-printing',
			role: 'Frontend Web Developer',
			title: 'Website 93 Printing',
			description:
				'Membangun website company profile sebagai media branding dan promosi digital bagi bisnis percetakan.',
			tags: ['Frontend', 'Company Profile', 'Branding'],
			url: '/apps/93_printing/index.html',
			linkLabel: 'Buka Sistem',
			image: img93Printing,
			previewBg: 'bg-accent'
		},
		{
			id: 'platform-game-kir',
			role: 'Game Developer',
			title: 'Platform Game Berbasis Web',
			description:
				'Membangun lebih dari sepuluh game edukatif berbasis HTML, CSS, dan JavaScript sebagai media pembelajaran untuk kegiatan ekstrakurikuler KIR.',
			tags: ['Game Dev', 'HTML', 'CSS', 'JavaScript'],
			url: '/apps/game_hszam/index.html',
			linkLabel: 'Buka Sistem',
			image: imgPlatformGame,
			previewBg: 'bg-accent'
		},
		{
			id: 'shortlink-linkku',
			role: 'Web Developer',
			title: 'Shortlink LinkKu',
			description: 'Layanan pemendek URL cepat dan mudah digunakan.',
			tags: ['Web App', 'Shortlink'],
			image: imgShortlinkLinkKu,
			previewBg: 'bg-neo-canvas'
		},
		{
			id: 'putra-sunda-jaya',
			role: 'Web Developer',
			title: 'Putra Sunda Jaya',
			description: 'Website profil bisnis dan layanan konstruksi & pengadaan.',
			tags: ['Web App', 'Company Profile'],
			image: imgPutraSundaJaya,
			previewBg: 'bg-secondary'
		},
		{
			id: 'web-keuangan',
			role: 'Web Developer',
			title: 'Sistem Keuangan',
			description: 'Aplikasi pembukuan dan pelaporan kas keuangan digital.',
			tags: ['Web App', 'Finance'],
			image: imgKeuangan,
			previewBg: 'bg-accent'
		},
		{
			id: 'web-kasir-custom',
			role: 'Web Developer',
			title: 'Kasir Custom',
			description: 'Aplikasi kasir (POS) fleksibel dengan pencatatan transaksi.',
			tags: ['Web App', 'POS', 'Kasir'],
			image: imgKasirCostom,
			previewBg: 'bg-neo-canvas'
		},
		{
			id: 'web-undangan-organisasi',
			role: 'Web Developer',
			title: 'Undangan Organisasi',
			description: 'Website undangan digital formal untuk acara rapat dan musyawarah.',
			tags: ['Web App', 'Invitation'],
			image: imgUndanganOrganisasi,
			previewBg: 'bg-secondary'
		},
		{
			id: 'web-buku-tamu',
			role: 'Web Developer',
			title: 'Buku Tamu Digital',
			description: 'Sistem pencatatan tamu digital untuk event dan kunjungan resmi.',
			tags: ['Web App', 'Guestbook'],
			image: imgBukuTamu,
			previewBg: 'bg-accent'
		}
	];

	const projects = $derived<DisplayProject[]>(
		rawProjects.map((p) => {
			const trans = projectTranslations[p.id]?.[$currentLang];
			let label: string | undefined;
			if (p.url) {
				const isInternalLiveApp = p.url.startsWith('/apps/');
				label = isInternalLiveApp
					? t[$currentLang].projects.openLive
					: t[$currentLang].projects.viewRepo;
			}
			return {
				...p,
				role: trans?.role ?? p.role,
				title: trans?.title ?? p.title,
				description: trans?.description ?? p.description,
				tags: trans?.tags ?? p.tags,
				linkLabel: label
			};
		})
	);

	type Certification = {
		id: string;
		title: string;
		issuer: string;
		image: string;
	};

	const rawCertifications: { id: string; image: string }[] = [
		{ id: 'algonova-l8', image: sertif1 },
		{ id: 'algonova-l9', image: sertif2 },
		{ id: 'naspo-2021', image: sertif3 },
		{ id: 'kisef-2023', image: sertif4 },
		{ id: 'aiseef-2023', image: sertif5 }
	];

	const certifications = $derived<Certification[]>(
		rawCertifications.map((c) => {
			const trans = certificationTranslations[c.id]?.[$currentLang];
			return {
				id: c.id,
				title: trans?.title ?? c.id,
				issuer: trans?.issuer ?? '',
				image: c.image
			};
		})
	);

	type ExperienceEntry = {
		title: string;
		period?: string;
		description?: string;
	};

	type ExperienceGroup = {
		category: string;
		items: ExperienceEntry[];
	};

	const rawExperiences: ExperienceGroup[] = [
		{
			category: 'Pengalaman Organisasi & Kepemimpinan',
			items: [
				{
					title: 'Penyelenggara Kegiatan Kolaborasi Robotika',
					description:
						'Menginisiasi dan menyelenggarakan kegiatan kolaborasi antarpelajar dalam pembelajaran robotika serta dasar-dasar pengembangan website. Bertanggung jawab dalam koordinasi peserta, penyusunan materi, dan pelaksanaan kegiatan untuk meningkatkan keterampilan teknologi dan kerja sama tim.'
				}
			]
		},
		{
			category: 'Pelatihan & Sertifikasi',
			items: [
				{
					title: 'Algorithmics.asia — Course Python',
					period: 'Oktober 2024 – Januari 2026'
				},
				{
					title: 'Ngoding Bareng Dea — React JS & Tailwind CSS',
					period: 'Mei 2025'
				},
				{
					title: 'Titik Nol Pare — Kursus Bahasa Inggris',
					period: 'Juni 2026'
				}
			]
		},
		{
			category: 'Prestasi',
			items: [
				{
					title: 'Juara Lomba NASPO — Pelestarian Budaya Melalui Pemanfaatan Limbah Plastik',
					period: '11–14 Desember 2021'
				},
				{
					title: 'Juara Lomba AISEEF — Lato-Lato Ronin Detector',
					period: '10–14 Februari 2023'
				},
				{
					title: 'Juara Lomba KISEF — Daur Ulang Botol Menjadi Hasil Karya Ondel-Ondel',
					period: '20–24 Februari 2023'
				}
			]
		}
	];

	const experiences = $derived(
		$currentLang === 'en'
			? [
					{
						category: t.en.experiences.org,
						items: [
							{
								title: 'Organizer of Robotics Collaboration Program',
								description:
									'Initiated and organized inter-student collaborative programs in robotics education and foundational web engineering. Coordinated participants, designed practical learning materials, and facilitated hands-on workshops.'
							}
						]
					},
					{
						category: t.en.experiences.training,
						items: [
							{
								title: 'Algorithmics.asia — Python Programming Track',
								period: 'October 2024 – January 2026'
							},
							{
								title: 'Ngoding Bareng Dea — React JS & Tailwind CSS',
								period: 'May 2025'
							},
							{
								title: 'Titik Nol English Course Pare',
								period: 'June 2026'
							}
						]
					},
					{
						category: t.en.experiences.awards,
						items: [
							{
								title:
									'NASPO Competition Winner — Cultural Preservation via Plastic Waste Innovation',
								period: '11–14 December 2021'
							},
							{
								title: 'AISEEF Competition Winner — Lato-Lato Ronin Detector',
								period: '10–14 February 2023'
							},
							{
								title: 'KISEF Competition Winner — Bottle Recycling into Ondel-Ondel Arts',
								period: '20–24 February 2023'
							}
						]
					}
				]
			: rawExperiences
	);

	// Set nomor WhatsApp format internasional tanpa tanda '+' (contoh: '6281234567890')
	const WHATSAPP_NUMBER = '6282111159144';
	const whatsappHref = $derived(
		WHATSAPP_NUMBER
			? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
					$currentLang === 'id'
						? 'Halo Hisyam, saya tertarik untuk berdiskusi mengenai proyek.'
						: 'Hello Hisyam, I am interested in discussing a project collaboration.'
				)}`
			: '#contact'
	);

	const activityPhotoModules = import.meta.glob<string>(
		'../lib/assets/Dokumentasi_Kegiatan/*.{jpeg,jpg,png,webp}',
		{
			eager: true,
			import: 'default'
		}
	);

	const PALETTES: NonNullable<Slide['palette']>[] = ['dawn', 'alpine', 'dusk', 'mist'];

	function filenameToSlideText(
		filename: string,
		lang: 'id' | 'en'
	): { title: string; caption: string } {
		const baseName = filename.replace(/\.[^.]+$/, '');
		const meta =
			activityTranslations[filename]?.[lang] ??
			activityTranslations[`${baseName}.jpeg`]?.[lang] ??
			activityTranslations[`${baseName}.png`]?.[lang] ??
			activityTranslations[`${baseName}.jpg`]?.[lang];
		if (meta) return meta;
		const clean = baseName.replace(/[_-]+/g, ' ');
		const title = clean.charAt(0).toUpperCase() + clean.slice(1);
		return {
			title,
			caption:
				lang === 'id'
					? 'Dokumentasi kegiatan dan kolaborasi.'
					: 'Field documentation and collaboration.'
		};
	}

	const polaroidSlides = $derived<Slide[]>(
		Object.entries(
			Object.entries(activityPhotoModules).reduce<Record<string, string>>((acc, [path, src]) => {
				const filename = path.split('/').pop() ?? '';
				const base = filename.replace(/\.[^.]+$/, '');
				const isWebp = path.endsWith('.webp');
				if (!acc[base] || isWebp) {
					acc[base] = src;
				}
				return acc;
			}, {})
		)
			.sort(([a], [b]) => a.localeCompare(b))
			.map(([base, src], index) => {
				const { title, caption } = filenameToSlideText(base, $currentLang);
				return {
					image: src,
					title,
					caption,
					alt: title,
					palette: PALETTES[index % PALETTES.length],
					seed: (index + 1) * 7
				};
			})
	);

	let pageRootEl: HTMLDivElement | undefined = $state();
	let projectCardWrapperEl: HTMLDivElement | undefined = $state();
	let certDialogEl: HTMLDialogElement | undefined = $state();
	let galleryDialogEl: HTMLDialogElement | undefined = $state();
	let projectDialogEl: HTMLDialogElement | undefined = $state();
	let certThumbnailsEl: HTMLElement | undefined = $state();
	let galleryThumbnailsEl: HTMLElement | undefined = $state();
	let projectThumbnailsEl: HTMLElement | undefined = $state();
	let activeSection = $state('');
	let activeProjectIndex = $state(0);
	let activeCertIndex = $state(0);
	let activeGalleryIndex = $state(0);
	let activeProjectModalIndex = $state(0);
	let showAllProjects = $state(false);

	// Smoothly auto-scroll the active thumbnail into view when changed
	$effect(() => {
		const idx = activeProjectModalIndex;
		if (projectThumbnailsEl) {
			const target = projectThumbnailsEl.children[idx] as HTMLElement | undefined;
			target?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
		}
	});

	$effect(() => {
		const idx = activeCertIndex;
		if (certThumbnailsEl) {
			const target = certThumbnailsEl.children[idx] as HTMLElement | undefined;
			target?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
		}
	});

	$effect(() => {
		const idx = activeGalleryIndex;
		if (galleryThumbnailsEl) {
			const target = galleryThumbnailsEl.children[idx] as HTMLElement | undefined;
			target?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
		}
	});

	// Action enabling fluid touch-swipe and mouse-drag scrolling on mobile, tablet & desktop
	function draggableScroll(node: HTMLElement) {
		let isDown = false;
		let startX = 0;
		let scrollLeft = 0;
		let hasDragged = false;

		function onPointerDown(e: PointerEvent) {
			if (e.button !== 0 && e.pointerType === 'mouse') return;
			isDown = true;
			hasDragged = false;
			startX = e.pageX - node.offsetLeft;
			scrollLeft = node.scrollLeft;
		}

		function onPointerMove(e: PointerEvent) {
			if (!isDown) return;
			const x = e.pageX - node.offsetLeft;
			const walk = x - startX;
			if (Math.abs(walk) > 4) {
				hasDragged = true;
				try {
					node.setPointerCapture(e.pointerId);
				} catch {}
			}
			if (hasDragged) {
				node.scrollLeft = scrollLeft - walk;
			}
		}

		function onPointerUp(e: PointerEvent) {
			if (isDown) {
				isDown = false;
				if (hasDragged) {
					try {
						node.releasePointerCapture(e.pointerId);
					} catch {}
				}
			}
		}

		function onPointerCancel(e: PointerEvent) {
			isDown = false;
			hasDragged = false;
			try {
				node.releasePointerCapture(e.pointerId);
			} catch {}
		}

		function onClickCapture(e: MouseEvent) {
			if (hasDragged) {
				e.stopPropagation();
				e.preventDefault();
			}
		}

		node.addEventListener('pointerdown', onPointerDown);
		node.addEventListener('pointermove', onPointerMove);
		node.addEventListener('pointerup', onPointerUp);
		node.addEventListener('pointercancel', onPointerCancel);
		node.addEventListener('click', onClickCapture, true);

		return {
			destroy() {
				node.removeEventListener('pointerdown', onPointerDown);
				node.removeEventListener('pointermove', onPointerMove);
				node.removeEventListener('pointerup', onPointerUp);
				node.removeEventListener('pointercancel', onPointerCancel);
				node.removeEventListener('click', onClickCapture, true);
			}
		};
	}
	const projectsWithImages = $derived(
		projects.filter((project): project is DisplayProject & { image: string } =>
			Boolean(project.image)
		)
	);
	const currentProject = $derived(projects[activeProjectIndex]);
	const currentCert = $derived(certifications[activeCertIndex]);
	const currentGallerySlide = $derived(polaroidSlides[activeGalleryIndex]);
	const currentModalProject = $derived(projectsWithImages[activeProjectModalIndex]);

	function openCertDialog(index: number) {
		activeCertIndex = index;
		certDialogEl?.showModal();
	}

	function closeCertDialog() {
		certDialogEl?.close();
	}

	function prevCert() {
		activeCertIndex = (activeCertIndex - 1 + certifications.length) % certifications.length;
	}

	function nextCert() {
		activeCertIndex = (activeCertIndex + 1) % certifications.length;
	}

	function handleCertDialogClose() {
		if (certDialogEl) {
			certDialogEl.returnValue = '';
		}
	}

	function openGalleryDialog(index: number) {
		activeGalleryIndex = index;
		galleryDialogEl?.showModal();
	}

	function closeGalleryDialog() {
		galleryDialogEl?.close();
	}

	function prevGallerySlide() {
		activeGalleryIndex = (activeGalleryIndex - 1 + polaroidSlides.length) % polaroidSlides.length;
	}

	function nextGallerySlide() {
		activeGalleryIndex = (activeGalleryIndex + 1) % polaroidSlides.length;
	}

	function handleGalleryDialogClose() {
		if (galleryDialogEl) {
			galleryDialogEl.returnValue = '';
		}
	}

	function openProjectDialog(projectId: string) {
		const idx = projectsWithImages.findIndex((p) => p.id === projectId);
		if (idx === -1) return;
		activeProjectModalIndex = idx;
		projectDialogEl?.showModal();
	}

	function closeProjectDialog() {
		projectDialogEl?.close();
	}

	function prevProjectModal() {
		activeProjectModalIndex =
			(activeProjectModalIndex - 1 + projectsWithImages.length) % projectsWithImages.length;
	}

	function nextProjectModal() {
		activeProjectModalIndex = (activeProjectModalIndex + 1) % projectsWithImages.length;
	}

	function handleProjectDialogClose() {
		if (projectDialogEl) {
			projectDialogEl.returnValue = '';
		}
	}

	function attachDialogBackdropClose(dialog: HTMLDialogElement | undefined) {
		if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

		const isOutside = (e: PointerEvent) => {
			const rect = dialog.getBoundingClientRect();
			return (
				e.clientX < rect.left ||
				e.clientX > rect.right ||
				e.clientY < rect.top ||
				e.clientY > rect.bottom
			);
		};

		let pressedOutside = false;
		const onPointerDown = (e: PointerEvent) => {
			pressedOutside = isOutside(e);
		};
		const onPointerUp = (e: PointerEvent) => {
			if (pressedOutside && isOutside(e)) dialog.close();
			pressedOutside = false;
		};

		dialog.addEventListener('pointerdown', onPointerDown);
		dialog.addEventListener('pointerup', onPointerUp);
		return () => {
			dialog.removeEventListener('pointerdown', onPointerDown);
			dialog.removeEventListener('pointerup', onPointerUp);
		};
	}

	$effect(() => attachDialogBackdropClose(certDialogEl));
	$effect(() => attachDialogBackdropClose(galleryDialogEl));
	$effect(() => attachDialogBackdropClose(projectDialogEl));

	function formatProjectNumber(index: number): string {
		return String(index + 1).padStart(2, '0');
	}

	async function animateProjectCard() {
		await tick();
		if (!projectCardWrapperEl || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			return;
		}
		registerGsap();
		gsap.fromTo(
			projectCardWrapperEl,
			{ opacity: 0, y: 14, scale: 0.985 },
			{
				opacity: 1,
				y: 0,
				scale: 1,
				duration: 0.34,
				ease: 'power2.out',
				clearProps: 'transform'
			}
		);
	}

	function selectProject(index: number) {
		showAllProjects = false;
		if (index === activeProjectIndex) return;
		activeProjectIndex = index;
		animateProjectCard();
	}

	function prevProject() {
		activeProjectIndex = (activeProjectIndex - 1 + projects.length) % projects.length;
		animateProjectCard();
	}

	function nextProject() {
		activeProjectIndex = (activeProjectIndex + 1) % projects.length;
		animateProjectCard();
	}

	const NAV_LINKS = $derived([
		{ id: 'skills', label: t[$currentLang].nav.skills },
		{ id: 'projects', label: t[$currentLang].nav.projects },
		{ id: 'craft', label: t[$currentLang].nav.craft },
		{ id: 'experience', label: t[$currentLang].nav.experience },
		{ id: 'gallery', label: t[$currentLang].nav.snapshots },
		{ id: 'contact', label: t[$currentLang].nav.contact }
	]);

	$effect(() => {
		const root = pageRootEl;
		if (!root) return;
		registerGsap();

		const navCtx = gsap.context(() => {
			for (const { id } of NAV_LINKS) {
				const target = document.getElementById(id);
				if (!target) continue;
				ScrollTrigger.create({
					trigger: target,
					start: 'top 45%',
					end: 'bottom 45%',
					onEnter: () => (activeSection = id),
					onEnterBack: () => (activeSection = id)
				});
			}
		}, root);

		const mm = gsap.matchMedia(root);
		mm.add(REDUCED_MOTION_QUERY, () => {
			// Global reading progress bar across the full page
			gsap.fromTo(
				'[data-scroll-progress]',
				{ scaleX: 0 },
				{
					scaleX: 1,
					ease: 'none',
					scrollTrigger: {
						trigger: root,
						start: 'top top',
						end: 'bottom bottom',
						scrub: true
					}
				}
			);

			// 1. Hero entrance choreography
			heroEntranceTimeline = gsap.timeline({
				paused: !isLoaderHidden,
				defaults: { ease: 'power3.out' }
			});
			heroEntranceTimeline
				.from('[data-hero-stagger]', {
					y: 24,
					opacity: 0,
					duration: 0.6,
					stagger: 0.08,
					clearProps: 'transform'
				})
				.from(
					'[data-hero-lanyard]',
					{
						y: 26,
						scale: 0.95,
						opacity: 0,
						duration: 0.7,
						clearProps: 'transform'
					},
					'-=0.45'
				)
				.from(
					'[data-hero-sticker]',
					{
						scale: 0.45,
						opacity: 0,
						duration: 0.52,
						stagger: 0.07,
						ease: 'back.out(1.7)',
						clearProps: 'transform'
					},
					'-=0.45'
				);

			// Idle subtle float on inner sticker visuals handled via GPU-accelerated CSS keyframes

			// Hero scroll-out parallax depth
			root.querySelectorAll<HTMLElement>('[data-hero-sticker]').forEach((el) => {
				const py = Number(el.dataset.parallaxY ?? -28);
				const prot = Number(el.dataset.parallaxRot ?? 0);
				gsap.to(el, {
					y: py,
					rotation: prot,
					ease: 'none',
					scrollTrigger: {
						trigger: '[data-hero-section]',
						start: 'top top',
						end: 'bottom top',
						scrub: true
					}
				});
			});

			gsap.to('[data-hero-copy]', {
				y: -26,
				ease: 'none',
				scrollTrigger: {
					trigger: '[data-hero-section]',
					start: 'top top',
					end: 'bottom top',
					scrub: true
				}
			});

			// 2. Skills marquee band reveal + scroll arrow scrub
			const skillsTl = gsap.timeline({
				scrollTrigger: {
					trigger: '#skills',
					start: 'top 88%',
					once: true
				}
			});
			skillsTl
				.from('[data-skills-label]', {
					x: -28,
					opacity: 0,
					duration: 0.5,
					ease: 'power3.out',
					clearProps: 'transform'
				})
				.from(
					['[data-skills-track]', '[data-skills-toggle]'],
					{
						y: 16,
						opacity: 0,
						duration: 0.45,
						stagger: 0.08,
						ease: 'power2.out',
						clearProps: 'transform'
					},
					'-=0.3'
				);

			gsap.to('[data-skills-arrow]', {
				x: 8,
				ease: 'none',
				scrollTrigger: {
					trigger: '#skills',
					start: 'top bottom',
					end: 'bottom top',
					scrub: true
				}
			});

			// 3. Featured Projects + Certifications reveal
			const projectsTl = gsap.timeline({
				scrollTrigger: {
					trigger: '#projects',
					start: 'top 80%',
					once: true
				}
			});
			projectsTl
				.from('[data-projects-panel]', {
					y: 34,
					opacity: 0,
					duration: 0.65,
					ease: 'power3.out',
					clearProps: 'transform'
				})
				.from(
					'[data-certs-aside]',
					{
						y: 40,
						opacity: 0,
						duration: 0.65,
						ease: 'power3.out',
						clearProps: 'transform'
					},
					'-=0.45'
				)
				.from(
					'[data-cert-card]',
					{
						y: 18,
						scale: 0.96,
						opacity: 0,
						duration: 0.42,
						stagger: 0.1,
						ease: 'back.out(1.4)',
						clearProps: 'transform'
					},
					'-=0.35'
				);

			// 4. Experience timeline & Call To Action scrollytelling
			const expTl = gsap.timeline({
				scrollTrigger: {
					trigger: '#experience',
					start: 'top 78%',
					once: true
				}
			});
			expTl
				.from('[data-exp-sidebar]', {
					x: -24,
					opacity: 0,
					duration: 0.5,
					ease: 'power3.out',
					clearProps: 'transform'
				})
				.from(
					'[data-exp-line]',
					{
						scaleY: 0,
						transformOrigin: 'top center',
						duration: 0.75,
						ease: 'power2.out'
					},
					'-=0.25'
				)
				.from(
					'[data-exp-dot]',
					{
						scale: 0,
						duration: 0.35,
						stagger: 0.16,
						ease: 'back.out(2)',
						clearProps: 'transform'
					},
					'-=0.65'
				)
				.from(
					'[data-exp-item]',
					{
						x: -18,
						opacity: 0,
						duration: 0.48,
						stagger: 0.16,
						ease: 'power2.out',
						clearProps: 'transform'
					},
					'-=0.68'
				)
				.from(
					'[data-exp-resume]',
					{
						y: 16,
						opacity: 0,
						duration: 0.42,
						ease: 'power2.out',
						clearProps: 'transform'
					},
					'-=0.2'
				)
				.from(
					'[data-cta-card]',
					{
						y: 32,
						opacity: 0,
						duration: 0.6,
						ease: 'power3.out',
						clearProps: 'transform'
					},
					0.1
				)
				.from(
					'[data-cta-stagger]',
					{
						y: 18,
						opacity: 0,
						duration: 0.45,
						stagger: 0.1,
						ease: 'power2.out',
						clearProps: 'transform'
					},
					0.28
				);

			// Starburst rotates smoothly as user scrolls through Experience/CTA
			gsap.to('[data-cta-starburst]', {
				rotation: 135,
				ease: 'none',
				scrollTrigger: {
					trigger: '#experience',
					start: 'top bottom',
					end: 'bottom top',
					scrub: 0.5
				}
			});

			// 5. Polaroid Gallery section reveal
			const galleryTl = gsap.timeline({
				scrollTrigger: {
					trigger: '#gallery',
					start: 'top 82%',
					once: true
				}
			});
			galleryTl
				.from('[data-gallery-header]', {
					y: 24,
					opacity: 0,
					duration: 0.5,
					ease: 'power3.out',
					clearProps: 'transform'
				})
				.from(
					'[data-gallery-stage]',
					{
						y: 30,
						opacity: 0,
						duration: 0.6,
						ease: 'power3.out',
						clearProps: 'transform'
					},
					'-=0.3'
				);

			// 6. Footer reveal
			gsap.from('[data-footer-inner]', {
				y: 16,
				opacity: 0,
				duration: 0.48,
				ease: 'power2.out',
				clearProps: 'transform',
				scrollTrigger: {
					trigger: '[data-footer]',
					start: 'top 96%',
					once: true
				}
			});
		});

		return () => {
			mm.revert();
			navCtx.revert();
		};
	});
</script>

<div id="top" bind:this={pageRootEl} class="flex min-h-screen w-full flex-col bg-background">
	{#if !isLoaderHidden}
		<div
			class="fixed inset-0 z-50 flex touch-none flex-col items-center justify-center overscroll-none bg-background px-4 transition-all duration-500 select-none {isLoaderComplete
				? 'pointer-events-none -translate-y-full opacity-0'
				: 'opacity-100'}"
			style="transition-timing-function: cubic-bezier(0.85, 0, 0.15, 1); touch-action: none; overscroll-behavior: none;"
			role="status"
			aria-live="polite"
			aria-label={t[$currentLang].loader.title}
			onwheel={(e) => e.preventDefault()}
			ontouchmove={(e) => e.preventDefault()}
		>
			<!-- Background retro grid effect -->
			<div class="neo-grid-bg pointer-events-none absolute inset-0 opacity-70"></div>

			<!-- Retro Neo-Brutalist Loader Card -->
			<div
				class="relative z-10 w-full max-w-md border-2 border-border bg-card p-6 shadow-neo sm:p-8"
			>
				<!-- Window Toolbar Header -->
				<div class="mb-5 flex items-center justify-between border-b-2 border-border pb-3.5">
					<div class="flex items-center gap-1.5" aria-hidden="true">
						<span class="size-3 rounded-full border-2 border-border bg-[#fe7a25]"></span>
						<span class="size-3 rounded-full border-2 border-border bg-[#e9e8ca]"></span>
						<span class="size-3 rounded-full border-2 border-border bg-[#006732]"></span>
					</div>
					<Badge variant="lime" class="px-2.5 py-0.5 text-[0.6875rem]">
						{t[$currentLang].loader.badge}
					</Badge>
				</div>

				<!-- Center Content + Text -->
				<div class="space-y-4">
					<div class="flex items-center justify-between gap-2">
						<span
							class="truncate font-display text-xs font-black tracking-tight text-foreground uppercase sm:text-sm"
						>
							{t[$currentLang].loader.title}
						</span>
						<span class="font-mono text-sm font-black text-primary">
							{Math.round(loadingProgress)}%
						</span>
					</div>

					<!-- Chunky Neo Brutalist Progress Bar -->
					<div
						class="relative h-6 w-full overflow-hidden border-2 border-border bg-neo-surface-subtle p-0.5 shadow-neo-sm"
					>
						<div
							class="h-full bg-primary transition-all duration-200 ease-out"
							style:width={`${loadingProgress}%`}
						>
							<!-- Retro diagonal stripes -->
							<div
								class="h-full w-full opacity-25"
								style="background-image: repeating-linear-gradient(45deg, #000 0, #000 10px, transparent 10px, transparent 20px);"
							></div>
						</div>
					</div>

					<!-- Status Step Subtitle -->
					<div
						class="flex items-center justify-between pt-1 font-mono text-xs text-muted-foreground"
					>
						<span class="truncate">
							{loaderStatusText()}
						</span>
						<span
							class="flex size-2 shrink-0 animate-pulse rounded-full bg-primary"
							aria-hidden="true"
						></span>
					</div>
				</div>
			</div>
		</div>
	{/if}

	<!-- Full-Screen Sticky Header with max-w-7xl centered content -->
	<header class="sticky top-0 z-40 w-full border-b-2 border-border bg-card">
		<div
			class="mx-auto flex w-full max-w-7xl items-center justify-between gap-2 px-4 py-2 sm:gap-3 sm:px-5 sm:py-2.5 md:gap-4 md:px-6 lg:gap-6 lg:px-8 lg:py-3.5"
		>
			<a
				href="#top"
				class="inline-flex shrink-0 items-center transition-transform hover:-translate-y-0.5 active:translate-y-0"
			>
				<Badge variant="lime" class="gap-1.5 px-2 py-1 text-xs sm:gap-2 sm:px-2.5 sm:py-1.5">
					<img
						src={logoHisyam}
						alt="Logo Hisyam"
						class="size-5 rounded-none border border-border object-cover sm:size-5.5 lg:size-6"
					/>
					<span class="font-mono font-bold tracking-wider">hszamm__</span>
				</Badge>
			</a>

			<nav
				aria-label="Primary"
				class="hidden items-center font-mono font-bold tracking-wider uppercase md:flex md:gap-3 md:text-[0.6875rem] lg:gap-5 lg:text-xs xl:gap-7"
			>
				{#each NAV_LINKS as item (item.id)}
					<a
						href={`#${item.id}`}
						class="whitespace-nowrap underline-offset-4 transition-colors hover:underline {activeSection ===
						item.id
							? 'text-[var(--retro-green-text)] underline decoration-[var(--retro-tangerine)] decoration-2'
							: ''}"
					>
						{item.label}
					</a>
				{/each}
			</nav>

			<div class="flex shrink-0 items-center gap-1.5 sm:gap-2 lg:gap-2.5">
				<!-- Language Switcher Toggle -->
				<button
					type="button"
					onclick={toggleLanguage}
					aria-label={$currentLang === 'id'
						? 'Ganti bahasa ke English'
						: 'Switch language to Indonesian'}
					class="inline-flex items-center gap-1 border-2 border-border bg-card px-2 py-1 font-mono text-xs font-black text-foreground uppercase shadow-neo-sm transition-transform hover:-translate-y-0.5 active:translate-y-0 sm:gap-1.5 sm:px-2.5 sm:py-1.5"
				>
					<span class={$currentLang === 'id' ? 'text-primary underline' : 'text-muted-foreground'}
						>ID</span
					>
					<span class="text-muted-foreground/60">/</span>
					<span class={$currentLang === 'en' ? 'text-primary underline' : 'text-muted-foreground'}
						>EN</span
					>
				</button>

				<Button
					variant="outline"
					size="icon-sm"
					class="sm:hidden"
					onclick={toggleTheme}
					aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
				>
					{#if isDark}
						<Sun class="size-4" />
					{:else}
						<Moon class="size-4" />
					{/if}
				</Button>
				<Button
					variant="outline"
					size="icon"
					class="hidden sm:inline-flex"
					onclick={toggleTheme}
					aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
				>
					{#if isDark}
						<Sun class="size-4" />
					{:else}
						<Moon class="size-4" />
					{/if}
				</Button>

				<Button
					href="#contact"
					variant="secondary"
					size="icon-sm"
					class="sm:hidden"
					aria-label={t[$currentLang].nav.contactMe}
				>
					<Mail class="size-4" />
				</Button>
				<Button
					href="#contact"
					variant="secondary"
					size="icon"
					class="hidden sm:inline-flex lg:hidden"
					aria-label={t[$currentLang].nav.contactMe}
				>
					<Mail class="size-4" />
				</Button>
				<Button href="#contact" variant="secondary" class="hidden lg:inline-flex">
					{t[$currentLang].nav.contactMe}
					<ArrowRight class="size-3.5" />
				</Button>
			</div>
		</div>
		<!-- Global Scrollytelling Progress Indicator -->
		<div
			aria-hidden="true"
			class="h-1 w-full overflow-hidden border-t-2 border-border bg-neo-surface-subtle motion-reduce:hidden"
		>
			<div data-scroll-progress class="h-full w-full origin-left scale-x-0 bg-primary"></div>
		</div>
	</header>

	<main class="w-full flex-1">
		<!-- Full-Screen Hero Section -->
		<section
			data-hero-section
			class="neo-grid-bg relative w-full overflow-x-clip border-b-2 border-border"
		>
			<div
				class="relative mx-auto grid w-full max-w-7xl items-center gap-6 px-4 pt-4 pb-8 sm:gap-8 sm:px-6 sm:pt-6 sm:pb-12 md:px-8 lg:grid-cols-12 lg:gap-10"
			>
				<!-- Floating Tech Sticker: Tilted Svelte Square (Top-Center, Desktop) -->
				<div
					aria-hidden="true"
					data-hero-sticker
					data-parallax-y="-42"
					data-parallax-rot="-16"
					class="pointer-events-none absolute top-4 left-[53%] z-20 hidden -translate-x-1/2 -rotate-12 lg:flex"
				>
					<div
						data-hero-sticker-inner
						class="flex size-13 items-center justify-center rounded-xl border-2 border-border bg-secondary text-secondary-foreground shadow-neo"
					>
						<svg viewBox="0 0 24 24" class="size-7 fill-current">
							<path d={siSvelte.path} />
						</svg>
					</div>
				</div>

				<!-- Floating Dev Sticker: Crimson Circular Braces Stamp (Bottom-Left Open Space) -->
				<div
					aria-hidden="true"
					data-hero-sticker
					data-parallax-y="-22"
					data-parallax-rot="14"
					class="pointer-events-none absolute bottom-6 left-[36%] z-20 hidden -rotate-12 lg:flex"
				>
					<div
						data-hero-sticker-inner
						class="flex size-13 items-center justify-center rounded-full border-2 border-border bg-accent text-accent-foreground shadow-neo"
					>
						<Braces class="size-6 stroke-[2.25]" />
					</div>
				</div>

				<!-- Left Intro Content -->
				<div data-hero-copy class="relative z-10 space-y-6 lg:col-span-7">
					<div class="space-y-4">
						<div data-hero-stagger>
							<Badge variant="default">{t[$currentLang].hero.badge}</Badge>
						</div>

						<h1
							data-hero-stagger
							class="font-display text-3xl leading-[1.02] font-black tracking-tight break-words uppercase sm:text-5xl lg:text-7xl"
						>
							{t[$currentLang].hero.headlinePrefix}<br />{t[$currentLang].hero.headlineSuffix}
						</h1>

						<p
							data-hero-stagger
							class="max-w-xl font-mono text-xs leading-relaxed break-words text-muted-foreground sm:text-base"
						>
							{t[$currentLang].hero.bio}
						</p>
					</div>

					<div
						data-hero-stagger
						class="flex w-full flex-col gap-3 sm:w-fit sm:flex-row sm:items-center"
					>
						<Button
							href="#projects"
							size="lg"
							variant="default"
							class="min-h-11 w-full justify-center sm:w-auto"
						>
							{t[$currentLang].hero.viewWork}
							<ArrowUpRight class="size-4" />
						</Button>
						<Button
							href="/Hisyam-Sayyid-Alzam-Resume.pdf"
							download="Hisyam-Sayyid-Alzam-Resume.pdf"
							target="_blank"
							rel="noopener noreferrer"
							size="lg"
							variant="outline"
							class="min-h-11 w-full justify-center sm:w-auto"
						>
							{t[$currentLang].hero.downloadResume}
							<Download class="size-4" />
						</Button>
					</div>

					<div data-hero-stagger class="space-y-2.5 pt-1">
						<p class="font-mono text-xs font-bold tracking-wider uppercase">
							{t[$currentLang].hero.connect}
						</p>
						<div class="flex items-center gap-2.5">
							<Button
								href={whatsappHref}
								target="_blank"
								rel="noopener noreferrer"
								variant="outline"
								size="icon"
								aria-label="Chat WhatsApp 082111159144"
								title="WhatsApp 082111159144"
							>
								<Icon icon="mdi:phone-outline" class="size-4" />
							</Button>
							<Button
								href="https://hisyamsayyid.my.id"
								variant="outline"
								size="icon"
								aria-label="Website https://hisyamsayyid.my.id"
								title="Website https://hisyamsayyid.my.id"
							>
								<Globe class="size-4" />
							</Button>
							<Button
								href="mailto:hisyamsayyidalzam10@gmail.com"
								variant="outline"
								size="icon"
								aria-label="Email hisyamsayyidalzam10@gmail.com"
								title="hisyamsayyidalzam10@gmail.com"
							>
								<Mail class="size-4" />
							</Button>
						</div>
					</div>
				</div>

				<!-- Right 3D Lanyard Stage (bounded overflow-hidden + outer floating badges) -->
				<div class="relative lg:col-span-5">
					<!-- Floating Cursor + "Hisyam" Pill Badge (Top-Right) -->
					<div
						aria-hidden="true"
						data-hero-sticker
						data-parallax-y="-48"
						data-parallax-rot="-4"
						class="pointer-events-none absolute -top-3 right-1 z-20 flex items-end gap-1 sm:-top-5 sm:-right-3"
					>
						<div data-hero-sticker-inner class="flex items-end gap-1">
							<svg
								viewBox="0 0 24 24"
								class="mb-0.5 size-5 shrink-0 drop-shadow-[2px_2px_0px_var(--neo-shadow-color)]"
							>
								<polygon
									points="3,3 21,10 13,13 10,21"
									fill="var(--primary)"
									stroke="var(--neo-black)"
									stroke-width="2.2"
									stroke-linejoin="round"
								/>
							</svg>
							<div
								class="rounded-full border-2 border-border bg-secondary px-3 py-0.5 font-display text-xs font-black tracking-tight text-secondary-foreground shadow-neo sm:px-4 sm:py-1 sm:text-base"
							>
								hszamm
							</div>
						</div>
					</div>

					<!-- Floating Terminal Speech Bubble (Upper-Left Edge of Lanyard) -->
					<div
						aria-hidden="true"
						data-hero-sticker
						data-parallax-y="-34"
						data-parallax-rot="8"
						class="pointer-events-none absolute top-10 -left-3 z-20 hidden -rotate-6 sm:-left-6 sm:flex"
					>
						<div
							data-hero-sticker-inner
							class="relative flex size-12 items-center justify-center rounded-xl border-2 border-border bg-primary text-primary-foreground shadow-neo sm:size-13"
						>
							<Terminal class="size-6 stroke-[2.25]" />
							<span
								class="absolute -bottom-1.5 left-3 size-3 rotate-45 border-r-2 border-b-2 border-border bg-primary"
							></span>
						</div>
					</div>

					<!-- Floating Git Branch Circular Stamp (Lower-Right Edge of Lanyard) -->
					<div
						aria-hidden="true"
						data-hero-sticker
						data-parallax-y="-20"
						data-parallax-rot="-14"
						class="pointer-events-none absolute -right-3 bottom-20 z-20 hidden rotate-12 sm:-right-5 sm:flex"
					>
						<div
							data-hero-sticker-inner
							class="flex size-12 items-center justify-center rounded-full border-2 border-border bg-card text-foreground shadow-neo sm:size-13"
						>
							<GitBranch class="size-6 stroke-[2.25]" />
						</div>
					</div>

					<div
						data-hero-lanyard
						class="relative h-[320px] w-full min-w-0 overflow-hidden border-2 border-border bg-secondary shadow-neo-lg sm:h-[420px] lg:h-[480px] print:h-auto print:bg-card print:p-6"
					>
						<div class="absolute inset-0 h-full w-full overflow-hidden print:hidden">
							{#if LanyardComponent}
								<LanyardComponent
									frontImage={lanyardFront}
									backImage={lanyardBack}
									cardColor="#e9e8ca"
									strapColor="#0f2116"
									finish="glossy"
									metal="gold"
									cornerRadius={0.08}
									size={0.56}
									strapLength={0.38}
									strapWidth={0.62}
									breeze={0.45}
									interactive={true}
									intro={true}
									onLoaded={handleLanyardLoaded}
								/>
							{/if}
						</div>

						<div class="hidden flex-col items-center justify-center text-center print:flex">
							<img
								src={lanyardFront}
								alt="Hisyam Sayyid Alzam ID"
								class="max-h-72 border-2 border-border object-contain shadow-neo"
							/>
						</div>

						<div
							class="pointer-events-none absolute right-3 bottom-3 z-10 sm:right-4 sm:bottom-4 print:hidden"
						>
							<Badge variant="lime">{t[$currentLang].hero.lanyardBadge}</Badge>
						</div>
					</div>
				</div>
			</div>
		</section>

		<!-- Full-Screen Skills Marquee Band (max-w-7xl centered) -->
		<section
			id="skills"
			aria-label="Skills"
			class="w-full border-b-2 border-border bg-neo-surface-subtle"
		>
			<div class="mx-auto flex w-full max-w-7xl items-stretch px-4 sm:px-6 md:px-8">
				<!-- Left Violet SKILLS -> Label Block -->
				<div
					data-skills-label
					class="flex shrink-0 flex-col justify-center gap-1 border-x-2 border-border bg-secondary px-3.5 py-3 text-secondary-foreground sm:min-w-44 sm:gap-1.5 sm:px-8 sm:py-6"
				>
					<span
						class="font-display text-xs font-black tracking-wider uppercase sm:text-base md:text-lg"
					>
						{t[$currentLang].hero.skillsLabel}
					</span>
					<span data-skills-arrow class="inline-flex">
						<ArrowRight class="size-3.5 sm:size-4" aria-hidden="true" />
					</span>
				</div>

				<!-- Infinite Tech Stack Marquee -->
				<div
					data-skills-track
					class="neo-marquee flex min-w-0 flex-1 items-center overflow-hidden"
					data-paused={isMarqueePaused}
				>
					<div class="neo-marquee-track">
						<ul class="flex items-center">
							{#each [...skills, ...skills] as skill, index (`a-${index}-${skill.name}`)}
								<li
									aria-hidden={index >= skills.length ? 'true' : undefined}
									class="flex shrink-0 flex-col items-center justify-center gap-1.5 px-6 py-3 sm:gap-2 sm:px-12 sm:py-4"
								>
									<svg
										viewBox="0 0 24 24"
										class="size-7 fill-current text-foreground sm:size-8"
										aria-hidden="true"
									>
										<path d={skill.icon.path} />
									</svg>
									<span
										class="font-mono text-[0.6875rem] font-semibold whitespace-nowrap text-foreground"
									>
										{skill.name}
									</span>
								</li>
							{/each}
						</ul>
						<div class="flex items-center" aria-hidden="true">
							{#each [...skills, ...skills] as skill, index (`b-${index}-${skill.name}`)}
								<div
									class="flex shrink-0 flex-col items-center justify-center gap-1.5 px-6 py-3 sm:gap-2 sm:px-12 sm:py-4"
								>
									<svg
										viewBox="0 0 24 24"
										class="size-7 fill-current text-foreground sm:size-8"
										aria-hidden="true"
									>
										<path d={skill.icon.path} />
									</svg>
									<span
										class="font-mono text-[0.6875rem] font-semibold whitespace-nowrap text-foreground"
									>
										{skill.name}
									</span>
								</div>
							{/each}
						</div>
					</div>
				</div>

				<!-- Accessible Pause/Play Toggle -->
				<button
					type="button"
					data-skills-toggle
					onclick={toggleMarquee}
					aria-label={isMarqueePaused
						? t[$currentLang].hero.marqueePlay
						: t[$currentLang].hero.marqueePause}
					class="flex shrink-0 items-center justify-center border-x-2 border-border bg-card px-2.5 text-foreground transition-colors hover:bg-neo-surface-subtle focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:px-3.5"
				>
					{#if isMarqueePaused}
						<Play class="size-4" aria-hidden="true" />
					{:else}
						<Pause class="size-4" aria-hidden="true" />
					{/if}
				</button>
			</div>
		</section>

		<!-- Full-Screen Featured Projects (Carousel) + Certifications Section -->
		<section
			id="projects"
			class="w-full border-b-2 border-border bg-background py-10 sm:py-16 md:py-20"
		>
			<div
				class="mx-auto grid w-full max-w-7xl items-stretch gap-6 px-4 sm:gap-8 sm:px-6 md:px-8 lg:grid-cols-12"
			>
				<!-- Left: Featured Projects (1 item at a time with Prev/Next + All Projects view) -->
				<div
					data-projects-panel
					class="flex min-w-0 flex-col justify-between gap-5 border-2 border-border bg-card p-4 shadow-neo sm:gap-6 sm:p-6 md:p-8 lg:col-span-8"
				>
					<div class="flex flex-wrap items-start justify-between gap-4">
						<div class="space-y-3">
							<h2
								class="font-display text-xl font-black tracking-tight uppercase sm:text-2xl md:text-3xl"
							>
								{t[$currentLang].projects.title}
							</h2>
							<Button
								variant="outline"
								size="sm"
								onclick={() => (showAllProjects = !showAllProjects)}
							>
								{#if showAllProjects}
									{t[$currentLang].projects.backToCarousel}
								{:else}
									{t[$currentLang].projects.viewAll} ({projects.length})
								{/if}
								<ArrowRight class="size-3.5" />
							</Button>
						</div>

						{#if !showAllProjects}
							<div class="flex items-center gap-2">
								<span
									class="border-2 border-border bg-neo-surface-subtle px-2.5 py-1 font-mono text-xs font-bold shadow-neo-sm"
								>
									{formatProjectNumber(activeProjectIndex)} / {formatProjectNumber(projects.length)}
								</span>
								<Button
									variant="accent"
									size="icon-sm"
									onclick={prevProject}
									aria-label={t[$currentLang].projects.prevProject}
								>
									<ChevronLeft class="size-4" />
								</Button>
								<Button
									variant="accent"
									size="icon-sm"
									onclick={nextProject}
									aria-label={t[$currentLang].projects.nextProject}
								>
									<ChevronRight class="size-4" />
								</Button>
							</div>
						{/if}
					</div>

					{#if showAllProjects}
						<div
							class="grid max-h-[450px] gap-3 overflow-y-auto pr-1 sm:grid-cols-2"
							aria-label="All featured projects"
						>
							{#each projects as project, i (project.id)}
								<div
									class="flex flex-col justify-between gap-3 border-2 border-border bg-neo-surface-subtle p-4 shadow-neo-sm transition-colors hover:bg-card"
								>
									<div class="space-y-2">
										<div class="flex items-center justify-between gap-2">
											<span class="font-mono text-xs font-bold text-muted-foreground">
												#{formatProjectNumber(i)}
											</span>
											<Badge variant="outline" class="px-2 py-0.5 text-[0.65rem]">
												{project.role}
											</Badge>
										</div>
										<h3 class="font-display text-base leading-snug font-black uppercase">
											{project.title}
										</h3>
										<p class="line-clamp-2 font-mono text-xs text-muted-foreground">
											{project.description}
										</p>
									</div>
									<div class="flex items-center justify-between gap-2 pt-1">
										<Button variant="outline" size="sm" onclick={() => selectProject(i)}>
											{t[$currentLang].projects.preview}
										</Button>
										{#if project.url}
											<Button
												href={project.url}
												target="_blank"
												rel="noopener noreferrer"
												variant="secondary"
												size="sm"
											>
												{project.linkLabel ?? t[$currentLang].projects.viewProject}
												<ArrowUpRight class="size-3.5" />
											</Button>
										{/if}
									</div>
								</div>
							{/each}
						</div>
					{:else}
						<div bind:this={projectCardWrapperEl} class="flex flex-1 flex-col">
							<Card.Root class="flex-1 justify-between">
								<div class="border-b-2 border-border p-4 {currentProject.previewBg}">
									<div
										class="neo-grid-bg relative flex h-44 items-center justify-center overflow-hidden border-2 border-border sm:h-56 md:h-64"
									>
										{#if currentProject.image}
											<button
												type="button"
												onclick={() => openProjectDialog(currentProject.id)}
												aria-label={`${t[$currentLang].projects.seeFullPreview} ${currentProject.title}`}
												class="group relative h-full w-full cursor-pointer focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
											>
												<img
													src={currentProject.image}
													alt={currentProject.title}
													loading="lazy"
													decoding="async"
													class="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
												/>
											</button>
										{:else}
											<div class="flex max-w-md flex-col items-center gap-3 p-6 text-center">
												<div class="flex flex-wrap items-center justify-center gap-2">
													<span
														class="border-2 border-border bg-foreground px-2.5 py-0.5 font-mono text-xs font-bold text-background shadow-neo-sm"
													>
														#{formatProjectNumber(activeProjectIndex)}
													</span>
													<Badge variant="lime">{currentProject.role}</Badge>
												</div>
												<p
													class="font-display text-xl leading-tight font-black text-foreground uppercase sm:text-2xl"
												>
													{currentProject.title}
												</p>
												<span
													class="inline-flex items-center gap-1.5 border-2 border-dashed border-border bg-card px-3 py-1 font-mono text-[0.6875rem] font-semibold text-muted-foreground"
												>
													<ImageIcon class="size-3.5" aria-hidden="true" />
													{t[$currentLang].projects.previewComingSoon}
												</span>
											</div>
										{/if}
									</div>
								</div>

								<Card.Header class="space-y-2">
									<div>
										<Badge variant="outline">{currentProject.role}</Badge>
									</div>
									<Card.Title>{currentProject.title}</Card.Title>
									<Card.Description>{currentProject.description}</Card.Description>
								</Card.Header>

								<Card.Content class="space-y-4">
									<div class="flex flex-wrap gap-1.5 sm:gap-2">
										{#each currentProject.tags as tag (tag)}
											<Badge variant="outline">{tag}</Badge>
										{/each}
									</div>
									<Separator />
								</Card.Content>

								<Card.Footer class="flex flex-wrap items-center justify-between gap-3">
									{#if currentProject.url}
										<Button
											href={currentProject.url}
											target="_blank"
											rel="noopener noreferrer"
											variant="outline"
											size="sm"
										>
											{currentProject.linkLabel ?? t[$currentLang].projects.viewProject}
											<ArrowUpRight class="size-3.5" />
										</Button>
									{/if}
								</Card.Footer>
							</Card.Root>
						</div>

						<!-- Carousel Pagination Dots -->
						<div class="flex flex-wrap items-center justify-center gap-2 pt-1">
							{#each projects as project, i (project.id)}
								<button
									type="button"
									onclick={() => selectProject(i)}
									aria-label={`Show project ${project.title}`}
									aria-current={activeProjectIndex === i ? 'true' : undefined}
									class="size-3 rounded-full border-2 border-border transition-colors {activeProjectIndex ===
									i
										? 'bg-foreground'
										: 'bg-card hover:bg-neo-surface-subtle'}"
								></button>
							{/each}
						</div>
					{/if}
				</div>

				<!-- Right: Certifications Tangerine Grid Panel -->
				<aside
					id="certifications"
					data-certs-aside
					class="neo-grid-accent-bg flex min-w-0 flex-col justify-between gap-4 border-2 border-border p-4 text-primary-foreground shadow-neo sm:gap-5 sm:p-6 md:p-8 lg:col-span-4"
				>
					<div class="flex items-center justify-between gap-2">
						<h2
							class="font-display text-xl font-black tracking-tight uppercase sm:text-2xl md:text-3xl"
						>
							{t[$currentLang].certs.title}
						</h2>
						<span
							class="border-2 border-border bg-card px-2 py-0.5 font-mono text-xs font-bold text-foreground shadow-neo-sm"
						>
							{certifications.length}
						</span>
					</div>

					<div class="grid flex-1 grid-cols-2 gap-2.5 sm:gap-3">
						{#each certifications as cert, i (cert.id)}
							<button
								type="button"
								data-cert-card
								onclick={() => openCertDialog(i)}
								aria-label={`Preview ${cert.title}`}
								class="neo-press group relative overflow-hidden border-2 border-border bg-card text-left shadow-neo-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none {i ===
								0
									? 'col-span-2 aspect-[16/10]'
									: 'aspect-[4/3]'}"
							>
								<img
									src={cert.image}
									alt={cert.title}
									loading="lazy"
									decoding="async"
									class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
								/>
								<span
									class="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 border-t-2 border-border bg-card/95 px-2.5 py-1.5 font-mono text-[0.65rem] font-bold text-foreground"
								>
									<span class="truncate">{cert.title}</span>
									<ArrowUpRight class="size-3 shrink-0" aria-hidden="true" />
								</span>
							</button>
						{/each}
					</div>

					<Button
						variant="outline"
						class="w-full justify-between"
						onclick={() => openCertDialog(0)}
					>
						<span>{t[$currentLang].certs.viewAll} ({certifications.length})</span>
						<ArrowRight class="size-4" />
					</Button>
				</aside>
			</div>
		</section>

		<!-- Sticky Scrollytelling Section: How I Build · The Craft -->
		<CraftStory />

		<!-- Full-Screen Experience (Left Pink + Timeline) & Call To Action (Right Violet Grid) -->
		<section
			id="experience"
			class="relative z-20 w-full border-b-2 border-border bg-background pt-16 pb-12 sm:py-16 md:py-20 lg:py-24"
		>
			<div
				class="mx-auto grid w-full max-w-7xl items-stretch gap-6 px-4 sm:gap-8 sm:px-6 md:px-8 lg:grid-cols-12"
			>
				<!-- Left: Experience Panel (Pink label column + White timeline) -->
				<div
					class="flex min-w-0 flex-col overflow-hidden border-2 border-border bg-card shadow-neo sm:flex-row lg:col-span-8"
				>
					<!-- Tangerine EXPERIENCE Sidebar -->
					<div
						data-exp-sidebar
						class="neo-grid-accent-bg flex shrink-0 flex-row items-center justify-between border-b-2 border-border px-5 py-4 text-accent-foreground sm:w-56 sm:flex-col sm:items-start sm:justify-center sm:gap-3 sm:border-r-2 sm:border-b-0 sm:px-6 sm:py-8 md:w-60 md:px-7"
					>
						<h2
							class="font-display text-lg font-black tracking-tight whitespace-nowrap uppercase sm:text-xl md:text-2xl"
						>
							{t[$currentLang].experiences.sidebarLabel}
						</h2>
						<ArrowRight class="size-4 shrink-0 sm:size-5" aria-hidden="true" />
					</div>

					<!-- Timeline & View Full Resume CTA -->
					<div class="flex flex-1 flex-col justify-between p-5 sm:p-7 md:p-8 lg:p-10">
						<div class="relative">
							<div
								aria-hidden="true"
								data-exp-line
								class="absolute top-2.5 bottom-2.5 left-[5px] w-0.5 bg-border"
							></div>
							<ol class="space-y-7 pl-6 sm:space-y-9 sm:pl-8">
								{#each experiences as group (group.category)}
									<li data-exp-item class="relative space-y-3.5">
										<span
											aria-hidden="true"
											data-exp-dot
											class="absolute top-1.5 -left-6 size-2.5 rounded-full bg-foreground sm:-left-8 sm:size-3"
										></span>
										<h3
											class="font-display text-sm font-black tracking-wide text-[var(--retro-green-text)] uppercase sm:text-base"
										>
											{group.category}
										</h3>

										<ul class="space-y-3.5">
											{#each group.items as item (item.title)}
												<li class="border-l-2 border-border/30 py-1 pl-4">
													<div
														class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1"
													>
														<p class="font-display text-sm font-bold text-foreground sm:text-base">
															{item.title}
														</p>
														{#if item.period}
															<span
																class="font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase"
															>
																{item.period}
															</span>
														{/if}
													</div>
													{#if item.description}
														<p
															class="mt-1.5 font-mono text-xs leading-relaxed text-muted-foreground sm:text-sm"
														>
															{item.description}
														</p>
													{/if}
												</li>
											{/each}
										</ul>
									</li>
								{/each}
							</ol>
						</div>

						<div data-exp-resume class="mt-8 pl-6 sm:mt-10 sm:pl-8">
							<Button
								href="/Hisyam-Sayyid-Alzam-Resume.pdf"
								target="_blank"
								rel="noopener noreferrer"
								variant="outline"
								size="lg"
								class="min-h-11 w-full justify-center border-border bg-card text-[var(--retro-green-text)] shadow-neo hover:bg-neo-surface-subtle sm:w-auto"
							>
								{t[$currentLang].experiences.viewResume}
								<ArrowRight class="size-4" />
							</Button>
						</div>
					</div>
				</div>

				<!-- Right: Retro Green Grid Call To Action Card -->
				<aside
					id="contact"
					data-cta-card
					class="neo-grid-violet-bg relative flex min-h-72 min-w-0 flex-col justify-center overflow-hidden border-2 border-border p-5 text-secondary-foreground shadow-neo sm:min-h-80 sm:p-8 md:p-10 lg:col-span-4"
				>
					<div class="relative z-10 max-w-xs space-y-6">
						<h2
							data-cta-stagger
							class="font-display text-xl leading-[1.08] font-black tracking-tight break-words uppercase sm:text-2xl md:text-3xl"
						>
							{t[$currentLang].contact.ctaHeadline1}<br />{t[$currentLang].contact.ctaHeadline2}<br
							/>{t[$currentLang].contact.ctaHeadline3}<br />{t[$currentLang].contact.ctaHeadline4}
						</h2>
						<div data-cta-stagger>
							<Button
								href={whatsappHref}
								target={WHATSAPP_NUMBER ? '_blank' : undefined}
								rel={WHATSAPP_NUMBER ? 'noopener noreferrer' : undefined}
								variant="outline"
								size="lg"
								class="min-h-11 w-full justify-center border-neo-black bg-neo-white text-neo-black shadow-neo hover:bg-neo-surface-subtle hover:text-foreground sm:w-auto"
							>
								{t[$currentLang].contact.ctaButton}
								<ArrowRight class="size-4" />
							</Button>
						</div>
					</div>

					<!-- Bottom-Right Tangerine Starburst Accent -->
					<svg
						viewBox="0 0 120 120"
						aria-hidden="true"
						data-cta-starburst
						class="pointer-events-none absolute -right-10 -bottom-10 size-36 sm:size-40"
					>
						<polygon
							points="114,60 94.8,69.3 106.8,87 85.5,85.5 87,106.8 69.3,94.8 60,114 50.7,94.8 33,106.8 34.5,85.5 13.2,87 25.2,69.3 6,60 25.2,50.7 13.2,33 34.5,34.5 33,13.2 50.7,25.2 60,6 69.3,25.2 87,13.2 85.5,34.5 106.8,33 94.8,50.7"
							fill="#fe7a25"
							stroke="#0f2116"
							stroke-width="4"
							stroke-linejoin="miter"
						/>
					</svg>
				</aside>
			</div>
		</section>

		<!-- Polaroid Line Carousel Section (Placed After Experience) -->
		<section id="gallery" class="w-full border-b-2 border-border bg-card py-10 sm:py-16 md:py-20">
			<div class="mx-auto w-full max-w-7xl space-y-4 px-4 sm:space-y-6 sm:px-6 md:px-8">
				<div data-gallery-header class="flex flex-wrap items-end justify-between gap-4">
					<div class="space-y-2.5">
						<Badge variant="pink">{t[$currentLang].snapshots.badge}</Badge>
						<h2
							class="font-display text-xl font-black tracking-tight uppercase sm:text-2xl md:text-3xl"
						>
							{t[$currentLang].snapshots.title}
						</h2>
					</div>
				</div>

				<div
					data-gallery-stage
					class="overflow-hidden border-2 border-border bg-background shadow-neo"
				>
					<PolaroidLineCarousel
						slides={polaroidSlides}
						height="520px"
						cardWidth={250}
						sag={42}
						onSelect={openGalleryDialog}
						ariaLabel="Polaroid photography gallery"
					/>
				</div>
			</div>
		</section>
	</main>

	<!-- Full-Screen Footer with max-w-7xl centered content -->
	<footer data-footer class="w-full bg-card pt-5 pb-4 sm:py-6">
		<div
			data-footer-inner
			class="mx-auto flex w-full max-w-7xl flex-col items-center gap-3.5 px-4 text-center sm:flex-row sm:flex-wrap sm:justify-between sm:gap-4 sm:px-6 sm:text-left md:px-8 lg:flex-nowrap"
		>
			<a
				href="#top"
				class="inline-flex shrink-0 items-center transition-transform hover:-translate-y-0.5 active:translate-y-0"
			>
				<Badge variant="lime" class="gap-2 px-2.5 py-1 text-xs sm:px-3 sm:py-1.5">
					<img
						src={logoHisyam}
						alt="Logo Hisyam"
						class="size-5 rounded-none border border-border object-cover sm:size-5.5"
					/>
					<span class="font-mono font-bold tracking-wider">hszamm__</span>
				</Badge>
			</a>
			<p class="max-w-md shrink font-mono text-xs text-muted-foreground">
				{t[$currentLang].footer.bio}
			</p>
			<div class="flex w-full items-center justify-between sm:w-auto sm:justify-center sm:pr-40 min-[1400px]:pr-0">
				<div
					class="grid grid-cols-3 gap-2 sm:flex sm:shrink-0 sm:items-center sm:justify-center sm:gap-2"
				>
					<Button
						href="mailto:hisyamsayyidalzam10@gmail.com"
						variant="outline"
						size="icon-sm"
						aria-label="Email hisyamsayyidalzam10@gmail.com"
						title="hisyamsayyidalzam10@gmail.com"
					>
						<Icon icon="mdi:email-outline" class="size-4" aria-hidden="true" />
					</Button>
					<Button
						href={whatsappHref}
						target="_blank"
						rel="noopener noreferrer"
						variant="outline"
						size="icon-sm"
						aria-label="Chat WhatsApp 0821-11159144"
						title="WhatsApp 0821-11159144"
					>
						<Icon icon="mdi:phone-outline" class="size-4" aria-hidden="true" />
					</Button>
					<Button
						href="https://www.instagram.com/hszamm__/"
						target="_blank"
						rel="noopener noreferrer"
						variant="outline"
						size="icon-sm"
						aria-label="Instagram @hszamm__"
						title="Instagram @hszamm__"
					>
						<Icon icon="mdi:instagram" class="size-4" aria-hidden="true" />
					</Button>
					<Button
						href="https://www.linkedin.com/in/hisyam-sayyid-alzam/"
						target="_blank"
						rel="noopener noreferrer"
						variant="outline"
						size="icon-sm"
						aria-label="LinkedIn Hisyam Sayyid Alzam"
						title="LinkedIn Hisyam Sayyid Alzam"
					>
						<svg viewBox="0 0 24 24" class="size-4 fill-current" aria-hidden="true">
							<path
								d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93zM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37z"
							/>
						</svg>
					</Button>
					<Button
						href="https://github.com/hsymm10"
						target="_blank"
						rel="noopener noreferrer"
						variant="outline"
						size="icon-sm"
						aria-label="GitHub hsymm10"
						title="GitHub hsymm10"
					>
						<Icon icon="mdi:github" class="size-4" aria-hidden="true" />
					</Button>
					<Button
						href="https://gitlab.com/hszamm"
						target="_blank"
						rel="noopener noreferrer"
						variant="outline"
						size="icon-sm"
						aria-label="GitLab Hisyam Sayyid Alzam (@hszamm)"
						title="GitLab @hszamm"
					>
						<Icon icon="mdi:gitlab" class="size-4" aria-hidden="true" />
					</Button>
				</div>
				<!-- Spacer for Hisyam'AI on mobile so 3x2 grid sits side-by-side with Hisyam'AI button -->
				<div class="w-[142px] shrink-0 sm:hidden" aria-hidden="true"></div>
			</div>
		</div>
	</footer>
</div>

<!-- Native Modal Dialog for Full Certificate Preview -->
<dialog
	bind:this={certDialogEl}
	data-lenis-prevent
	closedby="any"
	aria-labelledby="cert-dialog-title"
	onclose={handleCertDialogClose}
	class="m-auto max-h-[90svh] w-[calc(100vw-1.5rem)] max-w-4xl overflow-hidden border-2 border-border bg-card p-0 text-card-foreground shadow-neo-lg sm:w-[calc(100vw-2rem)]"
>
	<div class="flex flex-col">
		<div
			class="flex items-center justify-between gap-2.5 border-b-2 border-border bg-primary px-3.5 py-2.5 text-primary-foreground sm:gap-4 sm:px-5 sm:py-3.5"
		>
			<div class="min-w-0">
				<h2
					id="cert-dialog-title"
					class="line-clamp-2 font-display text-xs leading-tight font-black uppercase sm:truncate sm:text-base md:text-lg"
				>
					{currentCert.title}
				</h2>
				<p class="font-mono text-[0.6875rem] font-semibold opacity-80 sm:text-xs">
					{currentCert.issuer} &bull; {activeCertIndex + 1} / {certifications.length}
				</p>
			</div>

			<div class="flex shrink-0 items-center gap-1.5 sm:gap-2">
				<Button
					variant="outline"
					size="icon-sm"
					onclick={prevCert}
					aria-label={t[$currentLang].certs.prevCert}
				>
					<ChevronLeft class="size-4" />
				</Button>
				<Button
					variant="outline"
					size="icon-sm"
					onclick={nextCert}
					aria-label={t[$currentLang].certs.nextCert}
				>
					<ChevronRight class="size-4" />
				</Button>
				<Button
					variant="secondary"
					size="icon-sm"
					autofocus
					onclick={closeCertDialog}
					aria-label={t[$currentLang].certs.closeModal}
				>
					<X class="size-4" />
				</Button>
			</div>
		</div>

		<div
			class="neo-grid-bg flex max-h-[65svh] items-center justify-center overflow-auto p-4 sm:p-6"
		>
			<img
				src={currentCert.image}
				alt={currentCert.title}
				class="block h-auto max-h-[58svh] w-auto max-w-full border-2 border-border bg-neo-white object-contain shadow-neo"
			/>
		</div>

		<div
			bind:this={certThumbnailsEl}
			use:draggableScroll
			data-lenis-prevent
			class="flex cursor-grab [touch-action:pan-x] items-center gap-2 overflow-x-auto overscroll-x-contain border-t-2 border-border bg-neo-surface-subtle px-3 py-2.5 select-none [-webkit-overflow-scrolling:touch] active:cursor-grabbing sm:gap-2.5 sm:px-5 sm:py-3"
		>
			{#each certifications as cert, i (cert.id)}
				<button
					type="button"
					onclick={() => (activeCertIndex = i)}
					aria-label={`Select ${cert.title}`}
					aria-current={activeCertIndex === i ? 'true' : undefined}
					class="h-12 w-18 shrink-0 overflow-hidden border-2 transition-transform {activeCertIndex ===
					i
						? '-translate-y-0.5 border-border ring-2 ring-secondary'
						: 'border-border/50 opacity-75 hover:opacity-100'}"
				>
					<img src={cert.image} alt="" class="pointer-events-none h-full w-full object-cover" />
					<img
						src={cert.image}
						alt=""
						loading="lazy"
						decoding="async"
						class="pointer-events-none h-full w-full object-cover"
					/>
				</button>
			{/each}
		</div>
	</div>
</dialog>

<!-- Native Modal Dialog for Full Field Notes Photo Preview -->
<dialog
	bind:this={galleryDialogEl}
	data-lenis-prevent
	closedby="any"
	aria-labelledby="gallery-dialog-title"
	onclose={handleGalleryDialogClose}
	onkeydown={(e) => {
		if (e.key === 'ArrowLeft') prevGallerySlide();
		else if (e.key === 'ArrowRight') nextGallerySlide();
	}}
	class="m-auto max-h-[92svh] w-[calc(100vw-1.5rem)] max-w-6xl overflow-hidden border-2 border-border bg-card p-0 text-card-foreground shadow-neo-lg sm:w-[calc(100vw-2rem)]"
>
	{#if currentGallerySlide}
		<div class="flex flex-col">
			<div
				class="flex items-center justify-between gap-2.5 border-b-2 border-border bg-primary px-3.5 py-2.5 text-primary-foreground sm:gap-4 sm:px-5 sm:py-3.5"
			>
				<div class="min-w-0">
					<h2
						id="gallery-dialog-title"
						class="line-clamp-2 font-display text-xs leading-tight font-black uppercase sm:truncate sm:text-base md:text-lg"
					>
						{currentGallerySlide.title}
					</h2>
					<p class="truncate font-mono text-[0.6875rem] font-semibold opacity-85 sm:text-xs">
						{currentGallerySlide.caption} &bull; {activeGalleryIndex + 1} / {polaroidSlides.length}
					</p>
				</div>

				<div class="flex shrink-0 items-center gap-1.5 sm:gap-2">
					<Button
						variant="outline"
						size="icon-sm"
						onclick={prevGallerySlide}
						aria-label={t[$currentLang].snapshots.prevPhoto}
					>
						<ChevronLeft class="size-4" />
					</Button>
					<Button
						variant="outline"
						size="icon-sm"
						onclick={nextGallerySlide}
						aria-label={t[$currentLang].snapshots.nextPhoto}
					>
						<ChevronRight class="size-4" />
					</Button>
					<Button
						variant="secondary"
						size="icon-sm"
						autofocus
						onclick={closeGalleryDialog}
						aria-label={t[$currentLang].snapshots.closeModal}
					>
						<X class="size-4" />
					</Button>
				</div>
			</div>

			<div
				class="neo-grid-bg flex max-h-[70svh] items-center justify-center overflow-hidden p-3 sm:p-5"
			>
				<img
					src={currentGallerySlide.image}
					alt={currentGallerySlide.alt || currentGallerySlide.title}
					class="block h-auto max-h-[64svh] w-auto max-w-full border-2 border-border bg-neo-white object-contain shadow-neo"
				/>
			</div>

			<div
				bind:this={galleryThumbnailsEl}
				use:draggableScroll
				data-lenis-prevent
				class="flex cursor-grab [touch-action:pan-x] items-center gap-2 overflow-x-auto overscroll-x-contain border-t-2 border-border bg-neo-surface-subtle px-3 py-2.5 select-none [-webkit-overflow-scrolling:touch] active:cursor-grabbing sm:gap-2.5 sm:px-5 sm:py-3"
			>
				{#each polaroidSlides as slide, i (slide.image ?? i)}
					<button
						type="button"
						onclick={() => (activeGalleryIndex = i)}
						aria-label={`Select ${slide.title}`}
						aria-current={activeGalleryIndex === i ? 'true' : undefined}
						class="h-12 w-16 shrink-0 overflow-hidden border-2 transition-transform {activeGalleryIndex ===
						i
							? '-translate-y-0.5 border-border ring-2 ring-secondary'
							: 'border-border/50 opacity-75 hover:opacity-100'}"
					>
						<img src={slide.image} alt="" class="pointer-events-none h-full w-full object-cover" />
						<img
							src={slide.image}
							alt=""
							loading="lazy"
							decoding="async"
							class="pointer-events-none h-full w-full object-cover"
						/>
					</button>
				{/each}
			</div>
		</div>
	{/if}
</dialog>

<!-- Native Modal Dialog for Full Featured Project Preview -->
<dialog
	bind:this={projectDialogEl}
	data-lenis-prevent
	closedby="any"
	aria-labelledby="project-dialog-title"
	onclose={handleProjectDialogClose}
	onkeydown={(e) => {
		if (e.key === 'ArrowLeft') prevProjectModal();
		else if (e.key === 'ArrowRight') nextProjectModal();
	}}
	class="m-auto max-h-[90svh] w-[calc(100vw-1.5rem)] max-w-5xl overflow-hidden border-2 border-border bg-card p-0 text-card-foreground shadow-neo-lg sm:w-[calc(100vw-2rem)]"
>
	{#if currentModalProject}
		<div class="flex flex-col">
			<div
				class="flex items-center justify-between gap-2.5 border-b-2 border-border bg-primary px-3.5 py-2.5 text-primary-foreground sm:gap-4 sm:px-5 sm:py-3.5"
			>
				<div class="min-w-0">
					<h2
						id="project-dialog-title"
						class="line-clamp-2 font-display text-xs leading-tight font-black uppercase sm:truncate sm:text-base md:text-lg"
					>
						{currentModalProject.title}
					</h2>
					<p class="truncate font-mono text-[0.6875rem] font-semibold opacity-80 sm:text-xs">
						{currentModalProject.role} &bull; {activeProjectModalIndex + 1} /
						{projectsWithImages.length}
					</p>
				</div>

				<div class="flex shrink-0 items-center gap-1.5 sm:gap-2">
					<Button
						variant="outline"
						size="icon-sm"
						onclick={prevProjectModal}
						aria-label={t[$currentLang].projects.prevProject}
					>
						<ChevronLeft class="size-4" />
					</Button>
					<Button
						variant="outline"
						size="icon-sm"
						onclick={nextProjectModal}
						aria-label={t[$currentLang].projects.nextProject}
					>
						<ChevronRight class="size-4" />
					</Button>
					<Button
						variant="secondary"
						size="icon-sm"
						autofocus
						onclick={closeProjectDialog}
						aria-label={t[$currentLang].projects.closeModal}
					>
						<X class="size-4" />
					</Button>
				</div>
			</div>

			<div
				class="neo-grid-bg flex max-h-[65svh] items-center justify-center overflow-hidden p-4 sm:p-6"
			>
				<img
					src={currentModalProject.image}
					alt={currentModalProject.title}
					class="block h-auto max-h-[58svh] w-auto max-w-full border-2 border-border bg-neo-white object-contain shadow-neo"
				/>
			</div>

			<div
				bind:this={projectThumbnailsEl}
				use:draggableScroll
				data-lenis-prevent
				class="flex cursor-grab [touch-action:pan-x] items-center gap-2 overflow-x-auto overscroll-x-contain border-t-2 border-border bg-neo-surface-subtle px-3 py-2.5 select-none [-webkit-overflow-scrolling:touch] active:cursor-grabbing sm:gap-2.5 sm:px-5 sm:py-3"
			>
				{#each projectsWithImages as proj, i (proj.id)}
					<button
						type="button"
						onclick={() => (activeProjectModalIndex = i)}
						aria-label={`Select ${proj.title}`}
						aria-current={activeProjectModalIndex === i ? 'true' : undefined}
						class="h-12 w-18 shrink-0 overflow-hidden border-2 transition-transform {activeProjectModalIndex ===
						i
							? '-translate-y-0.5 border-border ring-2 ring-secondary'
							: 'border-border/50 opacity-75 hover:opacity-100'}"
					>
						<img src={proj.image} alt="" class="pointer-events-none h-full w-full object-cover" />
						<img
							src={proj.image}
							alt=""
							loading="lazy"
							decoding="async"
							class="pointer-events-none h-full w-full object-cover"
						/>
					</button>
				{/each}
			</div>
		</div>
	{/if}
</dialog>

<HisyamAI />

<style>
	@keyframes hero-sticker-float {
		0%,
		100% {
			transform: translateY(0);
		}
		50% {
			transform: translateY(-6px);
		}
	}

	:global([data-hero-sticker-inner]) {
		animation: hero-sticker-float 2.8s ease-in-out infinite;
		will-change: transform;
	}

	:global([data-hero-sticker]:nth-child(1) [data-hero-sticker-inner]) {
		animation-duration: 2.3s;
		animation-delay: 0s;
	}

	:global([data-hero-sticker]:nth-child(2) [data-hero-sticker-inner]) {
		animation-duration: 2.6s;
		animation-delay: 0.25s;
	}

	:global([data-hero-sticker]:nth-child(3) [data-hero-sticker-inner]) {
		animation-duration: 2.9s;
		animation-delay: 0.5s;
	}

	:global([data-hero-sticker]:nth-child(4) [data-hero-sticker-inner]) {
		animation-duration: 3.2s;
		animation-delay: 0.75s;
	}

	dialog:modal {
		overscroll-behavior: contain;
	}

	dialog::backdrop {
		overflow: hidden;
		overscroll-behavior: contain;
		background-color: rgb(13 13 13 / 0.72);
		backdrop-filter: blur(3px);
	}
</style>
