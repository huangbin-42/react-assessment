import { useEffect, useState } from 'react';

const MyProperties = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('/api/realfraction/properties');

      if (!response.ok) {
        throw new Error('Failed to fetch properties');
      }

      const data = await response.json();
      setProperties(data.properties || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  return (
    <div className="container py-4">
      <h2 className="mb-4">My Properties</h2>

      {/* Loading State */}
      {loading && (
        <div className="text-center py-5">
          <div className="spinner-border" role="status"></div>
          <p className="mt-2">Loading properties...</p>
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="alert alert-danger text-center">
          Error: {error}
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && properties.length === 0 && (
        <div className="alert alert-info text-center">
          No properties found
        </div>
      )}

      {/* Data Table */}
      {!loading && !error && properties.length > 0 && (
        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>Token ID</th>
                <th>Title</th>
                <th>Type</th>
                <th>Owner Address</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {properties.map((p) => (
                <tr key={p.tokenId}>
                  <td>{p.tokenId}</td>
                  <td>{p.title}</td>
                  <td>{p.propertyType}</td>
                  <td className="text-muted">{p.ownerAddress}</td>
                  <td>
                    <span className={`badge ${p.status === 'listed' ? 'bg-success' : 'bg-secondary'}`}>
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MyProperties;