import { useState } from 'react';
import { Save, X } from 'lucide-react';
import { Card } from '../components/Card';

export const Forms = () => {
  const [formData, setFormData] = useState({
    propertyName: '',
    propertyType: '',
    price: '',
    location: '',
    bedrooms: '',
    bathrooms: '',
    area: '',
    description: '',
    features: [] as string[],
    status: 'For Sale',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Form submitted successfully!');
  };

  const featureOptions = ['Pool', 'Garden', 'Garage', 'Security System', 'Gym', 'Balcony'];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-primary">Forms</h1>
        <p className="text-secondary mt-1">Create and manage property listings</p>
      </div>

      <Card>
        <h2 className="text-xl font-semibold text-primary mb-6">Add New Property</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-primary mb-2">
                Property Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.propertyName}
                onChange={(e) => setFormData({ ...formData, propertyName: e.target.value })}
                className="input-field"
                placeholder="Enter property name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-primary mb-2">
                Property Type <span className="text-red-500">*</span>
              </label>
              <select
                required
                value={formData.propertyType}
                onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                className="input-field"
              >
                <option value="">Select type</option>
                <option value="Villa">Villa</option>
                <option value="Apartment">Apartment</option>
                <option value="Condo">Condo</option>
                <option value="House">House</option>
                <option value="Townhouse">Townhouse</option>
                <option value="Penthouse">Penthouse</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-primary mb-2">
                Price <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                required
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="input-field"
                placeholder="0"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-primary mb-2">
                Location <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="input-field"
                placeholder="City, State"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-primary mb-2">Bedrooms</label>
              <input
                type="number"
                value={formData.bedrooms}
                onChange={(e) => setFormData({ ...formData, bedrooms: e.target.value })}
                className="input-field"
                placeholder="0"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-primary mb-2">Bathrooms</label>
              <input
                type="number"
                value={formData.bathrooms}
                onChange={(e) => setFormData({ ...formData, bathrooms: e.target.value })}
                className="input-field"
                placeholder="0"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-primary mb-2">Area (sqft)</label>
              <input
                type="number"
                value={formData.area}
                onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                className="input-field"
                placeholder="0"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-primary mb-2">Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="input-field"
              >
                <option value="For Sale">For Sale</option>
                <option value="For Rent">For Rent</option>
                <option value="Sold">Sold</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-primary mb-2">Description</label>
            <textarea
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="input-field"
              placeholder="Enter property description..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-primary mb-3">Features</label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {featureOptions.map((feature) => (
                <label key={feature} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.features.includes(feature)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setFormData({ ...formData, features: [...formData.features, feature] });
                      } else {
                        setFormData({
                          ...formData,
                          features: formData.features.filter((f) => f !== feature),
                        });
                      }
                    }}
                    className="w-4 h-4 text-blue-500 rounded focus:ring-2 focus:ring-blue-500"
                  />
                  <span className="text-sm text-primary">{feature}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-primary mb-2">Property Images</label>
            <div className="border-2 border-dashed border-custom rounded-lg p-8 text-center hover:border-blue-500 transition-colors cursor-pointer">
              <p className="text-secondary mb-2">Click to upload or drag and drop</p>
              <p className="text-xs text-tertiary">PNG, JPG, GIF up to 10MB</p>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button type="submit" className="btn-primary flex items-center gap-2">
              <Save size={18} />
              <span>Save Property</span>
            </button>
            <button type="button" className="px-6 py-2 rounded-lg border border-custom hover:bg-tertiary transition-colors flex items-center gap-2">
              <X size={18} />
              <span>Cancel</span>
            </button>
          </div>
        </form>
      </Card>
    </div>
  );
};
