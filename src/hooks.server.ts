import type { Handle } from '@sveltejs/kit';

const NEW_SITE = 'https://smith-laundry.pages.dev/';

// เว็บนี้ย้ายไปที่ใหม่แล้ว ทุกหน้าส่งต่อไปหน้าแรกของเว็บใหม่
export const handle: Handle = () =>
	new Response(null, { status: 302, headers: { location: NEW_SITE } });
