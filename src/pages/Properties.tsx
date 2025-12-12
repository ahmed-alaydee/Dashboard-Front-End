import { useEffect, useState } from 'react';
import { Search, Filter, Download, Eye, MapPin, Bed, Bath, Square } from 'lucide-react';
import { Card } from '../components/Card';
import { mockApi, Property } from '../services/mockApi';
import { useTranslation } from '../i18n/useTranslation';

export const Properties = () => {
  const { t } = useTranslation();
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    const fetchProperties = async () => {
      setLoading(true);
      const { data } = await mockApi.properties.getAll();
      if (data) setProperties(data);
      setLoading(false);
    };

    fetchProperties();
  }, []);

  const filteredProperties = properties.filter((property) => {
    const matchesSearch =
      property.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      property.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || property.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const handleExport = () => {
    const csv = [
      ['Name', 'Location', 'Price', 'Status', 'Type', 'Bedrooms', 'Bathrooms', 'Area'],
      ...filteredProperties.map((p) => [
        p.name,
        p.location,
        p.price,
        p.status,
        p.type,
        p.bedrooms,
        p.bathrooms,
        p.area,
      ]),
    ]
      .map((row) => row.join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'properties.csv';
    a.click();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-primary">{t('properties.title')}</h1>
          <p className="text-secondary mt-1">Manage and view all properties</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <span>+</span>
          <span>{t('properties.addProperty')}</span>
        </button>
      </div>

      <Card>
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-tertiary" size={20} />
            <input
              type="text"
              placeholder="Search properties..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10"
            />
          </div>
          <div className="flex gap-2">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="input-field"
            >
              <option value="all">All Status</option>
              <option value="For Sale">For Sale</option>
              <option value="For Rent">For Rent</option>
            </select>
            <button
              onClick={handleExport}
              className="btn-primary flex items-center gap-2"
            >
              <Download size={18} />
              <span className="hidden sm:inline">Export</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProperties.map((property) => (
            <div
              key={property.id}
              className="group cursor-pointer rounded-xl overflow-hidden border border-custom hover:shadow-custom-lg transition-all bg-primary"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={property.image}
                  alt={property.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute top-3 left-3 bg-white dark:bg-gray-800 px-3 py-1 rounded-full text-xs font-semibold text-gray-900 dark:text-white">
                  {property.type}
                </div>
                <div className="absolute top-3 right-3 bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  {property.status}
                </div>
                <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-black/60 text-white px-2 py-1 rounded-md text-xs">
                  <Eye size={12} />
                  <span>{property.views}</span>
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-semibold text-lg text-primary mb-2 truncate">{property.name}</h3>
                <div className="flex items-center gap-1 text-sm text-secondary mb-4">
                  <MapPin size={14} />
                  <span className="truncate">{property.location}</span>
                </div>

                <div className="flex items-center gap-4 mb-4 text-sm text-secondary">
                  <div className="flex items-center gap-1">
                    <Bed size={16} />
                    <span>{property.bedrooms}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Bath size={16} />
                    <span>{property.bathrooms}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Square size={16} />
                    <span>{property.area} sqft</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-custom">
                  <span className="text-2xl font-bold text-blue-500">
                    ${property.price.toLocaleString()}
                  </span>
                  <button className="text-sm text-blue-500 hover:text-blue-600 font-medium">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProperties.length === 0 && (
          <div className="text-center py-12">
            <Home size={48} className="mx-auto text-tertiary mb-4" />
            <p className="text-secondary">No properties found</p>
          </div>
        )}
      </Card>
    </div>
  );
};
