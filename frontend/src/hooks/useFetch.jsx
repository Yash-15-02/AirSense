import { useState, useEffect } from 'react';

const useFetch = (request) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    request().then((response) => {
      setData(response.data);
      setLoading(false);
    });
  }, [request]);

  return { data, loading };
};

export default useFetch;
