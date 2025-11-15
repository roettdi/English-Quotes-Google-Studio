
export const slugify = (text: string): string => {
  return text
    .toString()
    .toLowerCase()
    .replace(/\s+/g, '-') // Replace spaces with -
    .replace(/[ä]/g, 'ae') // Replace ä with ae
    .replace(/[ö]/g, 'oe') // Replace ö with oe
    .replace(/[ü]/g, 'ue') // Replace ü with ue
    .replace(/[ß]/g, 'ss') // Replace ß with ss
    .replace(/[^\w\-]+/g, '') // Remove all non-word chars
    .replace(/\-\-+/g, '-') // Replace multiple - with single -
    .replace(/^-+/, '') // Trim - from start of text
    .replace(/-+$/, ''); // Trim - from end of text
};
