{
  const li = document.getElementById('li');
  if (li) li.href = 'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(location.href);

  const toast = document.getElementById('toast');
  const copyBtn = document.getElementById('copy');
  if (copyBtn && toast) copyBtn.addEventListener('click', async () => {
    let msg = 'Link copied';
    try { await navigator.clipboard.writeText(location.href); }
    catch (e) { msg = 'Copy the link from the address bar'; }
    toast.textContent = msg;
    toast.classList.add('on');
    setTimeout(() => toast.classList.remove('on'), 1800);
  });
}
