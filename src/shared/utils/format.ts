import dayjs from 'dayjs';
export const formatDate = (date: string) => dayjs(date).format('DD MMM YYYY');
export const formatDateTime = (date: string) => dayjs(date).format('DD MMM YYYY, h:mm A');
export const initials = (name: string) => name.split(' ').map((word) => word[0]).slice(0, 2).join('').toUpperCase();
