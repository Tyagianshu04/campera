import React, { useState, useEffect } from 'react';
import { resourcesAPI } from '../services/api';

const Resources = () => {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);

  // Handle resource download
  const handleDownload = async (resource) => {
    try {
      const resourceId = resource._id || resource.id;
      const fileUrl = resource.url || resource.fileUrl;
      
      // Check if resource has a valid URL or fileName (real uploaded file)
      if ((fileUrl && fileUrl.trim() !== '') || resource.fileName) {
        // For uploaded files with fileName, construct the download URL
        let downloadUrl = fileUrl;
        
        if (!downloadUrl && resource.fileName) {
          // Construct URL from server uploads folder
          downloadUrl = `http://localhost:5000/uploads/${resource.fileName}`;
        }
        
        // Trigger actual file download
        const link = document.createElement('a');
        link.href = downloadUrl;
        link.download = resource.fileName || `${resource.title}.${resource.type.toLowerCase()}`;
        link.target = '_blank';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Update local state
        setResources(resources.map(r => 
          (r._id || r.id) === resourceId
            ? { ...r, downloads: (r.downloads || 0) + 1 }
            : r
        ));
        
        console.log('Downloaded:', resource.title);
      } else {
        // No file available
        alert(`⚠️ File Not Available\n\nThis resource doesn't have a downloadable file attached yet.\n\nResource: ${resource.title}\nType: ${resource.type}\n\nPlease contact the administrator to upload the file.`);
      }
    } catch (error) {
      console.error('Download error:', error);
      alert('❌ Download failed. Please try again or contact support.');
    }
  };
  
  const demoResources = [
    {
      id: 1,
      title: 'Data Structures & Algorithms Notes',
      subject: 'DSA',
      type: 'PDF',
      size: '12.5 MB',
      uploadedBy: 'Prof. Sharma',
      date: 'Oct 1, 2025',
      downloads: 245,
      icon: '📄'
    },
    {
      id: 2,
      title: 'DBMS Complete Tutorial',
      subject: 'DBMS',
      type: 'Video',
      size: '450 MB',
      uploadedBy: 'Prof. Kumar',
      date: 'Sep 28, 2025',
      downloads: 189,
      icon: '🎥'
    },
    {
      id: 3,
      title: 'Machine Learning Handbook',
      subject: 'AI',
      type: 'PDF',
      size: '25.8 MB',
      uploadedBy: 'Prof. Patel',
      date: 'Sep 25, 2025',
      downloads: 312,
      icon: '📄'
    },
    {
      id: 4,
      title: 'React JS Complete Guide',
      subject: 'Web Development',
      type: 'Link',
      uploadedBy: 'Prof. Singh',
      date: 'Oct 5, 2025',
      downloads: 178,
      icon: '🔗'
    },
    {
      id: 5,
      title: 'Operating Systems Lectures',
      subject: 'OS',
      type: 'Video',
      size: '680 MB',
      uploadedBy: 'Prof. Verma',
      date: 'Sep 20, 2025',
      downloads: 267,
      icon: '🎥'
    },
    {
      id: 6,
      title: 'Cloud Computing Presentation',
      subject: 'Cloud',
      type: 'PPT',
      size: '8.2 MB',
      uploadedBy: 'Prof. Gupta',
      date: 'Oct 3, 2025',
      downloads: 156,
      icon: '📊'
    }
  ];

  // Load resources from MongoDB
  useEffect(() => {
    const loadResources = async () => {
      try {
        setLoading(true);
        const resourcesData = await resourcesAPI.getAll();
        console.log('Loaded resources from MongoDB:', resourcesData);
        
        if (resourcesData && Array.isArray(resourcesData) && resourcesData.length > 0) {
          setResources(resourcesData);
        } else {
          // Use demo data if MongoDB is empty
          setResources(demoResources);
        }
      } catch (error) {
        console.error('Error loading resources:', error);
        // Use demo data on error
        setResources(demoResources);
      } finally {
        setLoading(false);
      }
    };

    loadResources();
  }, []);

  const getTypeIcon = (type) => {
    const icons = {
      'PDF': '📄',
      'Video': '🎥',
      'Link': '🔗',
      'PPT': '📊',
      'DOC': '📝',
      'XLS': '📈',
      'ZIP': '📦',
      'Image': '🖼️',
      'Audio': '🎵',
      'Code': '💻',
      'Other': '📁'
    };
    return icons[type] || '📄';
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'PDF': return 'from-red-500 to-red-600';
      case 'Video': return 'from-blue-500 to-blue-600';
      case 'Link': return 'from-green-500 to-green-600';
      case 'PPT': return 'from-orange-500 to-orange-600';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  if (loading) {
    return (
      <div className="card text-center py-12">
        <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-purple-600 mb-4"></div>
        <p className="text-xl font-bold gradient-text">Loading resources...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-black gradient-text-green mb-2">Learning Resources</h1>
            <p className="text-gray-700 font-semibold">Access study materials, notes, and videos</p>
          </div>
          <button className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-3 rounded-xl font-bold transition-all duration-300 hover:scale-105">
            Upload Resource
          </button>
        </div>
      </div>

      {/* Resources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {resources.length === 0 ? (
          <div className="col-span-full card text-center py-12">
            <p className="text-gray-500 font-medium">No resources available yet. Admin can add resources from the Admin Panel.</p>
          </div>
        ) : (
          resources.map((resource) => (
          <div key={resource._id || resource.id} className="card group hover:border-purple-300">
            <div className="flex items-start gap-4">
              <div className={`w-16 h-16 bg-gradient-to-br ${getTypeColor(resource.type)} rounded-2xl flex items-center justify-center text-3xl`}>
                {getTypeIcon(resource.type)}
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-purple-600 transition-colors">
                  {resource.title}
                </h3>
                <p className="text-sm text-purple-600 font-semibold mb-2">{resource.subject}</p>
                <div className="flex items-center gap-4 text-xs text-gray-600 font-medium mb-3">
                  <span className="bg-gray-100 px-2 py-1 rounded-lg font-bold">{resource.type}</span>
                  {resource.size && <span>{resource.size}</span>}
                  <span>📥 {resource.downloads}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-xs text-gray-500">
                    <p className="font-semibold">By {resource.uploadedBy}</p>
                    <p>{resource.date}</p>
                  </div>
                  <button 
                    onClick={() => handleDownload(resource)}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-xl font-bold text-sm transition-all duration-300 hover:scale-105"
                  >
                    Download
                  </button>
                </div>
              </div>
            </div>
          </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Resources;
