export const handleCopy = async (text: string) => {
  if (!text) return;

  try {
    await navigator.clipboard.writeText(text);
  } catch (error) {
    console.error('텍스트 복사 실패:', error);
  }
};
