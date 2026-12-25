import {useEffect, useState} from 'react';

const QUERY = '(max-width: 1000px)';

export default function useMobile() {
  const [mobile, setMobile] = useState(() => typeof matchMedia === 'function' && matchMedia(QUERY).matches);

  useEffect(() => {
    const media = matchMedia(QUERY);
    const update = () => setMobile(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  return mobile;
}
