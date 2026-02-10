// Test script to add sample syllabus and assignments
const http = require('http');

// Sample syllabus data
const syllabusData = [
  {
    subject: 'Data Structures',
    topic: 'Binary Trees',
    description: 'Learn binary tree implementation and traversal methods',
    targetDate: '2025-10-15',
    week: 5
  },
  {
    subject: 'Database Management',
    topic: 'Normalization',
    description: 'Understanding 1NF, 2NF, 3NF, and BCNF',
    targetDate: '2025-10-18',
    week: 6
  },
  {
    subject: 'Operating Systems',
    topic: 'Process Scheduling',
    description: 'CPU scheduling algorithms - FCFS, SJF, Round Robin',
    targetDate: '2025-10-22',
    week: 7
  }
];

// Sample assignment data
const assignmentsData = [
  {
    title: 'DSA Assignment 1 - Binary Search Tree',
    subject: 'Data Structures',
    description: 'Implement a Binary Search Tree with insertion, deletion, and search operations',
    deadline: '2025-10-20',
    totalMarks: 50,
    assignedBy: 'Prof. Sharma',
    priority: 'high'
  },
  {
    title: 'DBMS Assignment 2 - ER Diagram',
    subject: 'Database Management',
    description: 'Create an ER diagram for a library management system',
    deadline: '2025-10-25',
    totalMarks: 40,
    assignedBy: 'Prof. Kumar',
    priority: 'medium'
  },
  {
    title: 'OS Lab - Process Synchronization',
    subject: 'Operating Systems',
    description: 'Implement producer-consumer problem using semaphores',
    deadline: '2025-10-28',
    totalMarks: 30,
    assignedBy: 'Prof. Verma',
    priority: 'medium'
  }
];

// Function to make POST request
function postData(path, data) {
  return new Promise((resolve, reject) => {
    const postData = JSON.stringify(data);
    
    const options = {
      hostname: 'localhost',
      port: 5000,
      path: path,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
      }
    };

    const req = http.request(options, (res) => {
      let responseData = '';

      res.on('data', (chunk) => {
        responseData += chunk;
      });

      res.on('end', () => {
        if (res.statusCode === 201 || res.statusCode === 200) {
          resolve(JSON.parse(responseData));
        } else {
          reject(new Error(`Status ${res.statusCode}: ${responseData}`));
        }
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    req.write(postData);
    req.end();
  });
}

async function seedData() {
  console.log('🌱 Starting to seed syllabus and assignments data...\n');

  try {
    // Add syllabus
    console.log('📖 Adding syllabus checkpoints...');
    for (const syllabus of syllabusData) {
      const result = await postData('/api/syllabus', syllabus);
      console.log(`  ✅ Added: ${result.subject} - ${result.topic}`);
    }

    console.log('\n📝 Adding assignments...');
    // Add assignments
    for (const assignment of assignmentsData) {
      const result = await postData('/api/assignments', assignment);
      console.log(`  ✅ Added: ${result.title}`);
    }

    console.log('\n🎉 Successfully seeded all data!');
    console.log('\n📊 Summary:');
    console.log(`   - ${syllabusData.length} syllabus checkpoints added`);
    console.log(`   - ${assignmentsData.length} assignments added`);
    console.log('\n✨ You can now view them in the Admin Panel!');
    
  } catch (error) {
    console.error('\n❌ Error seeding data:', error.message);
  }
}

seedData();
