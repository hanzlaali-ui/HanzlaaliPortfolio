async function testContactAPI() {
  const formData = new FormData();
  formData.append('name', 'John Doe');
  formData.append('email', 'john@example.com');
  formData.append('phone', '1234567890');
  formData.append('subject', 'Test Subject');
  formData.append('message', 'Hello World');
  formData.append('date', '2023-10-01');

  try {
    const response = await fetch('http://localhost:3000/api/contact', {
      method: 'POST',
      body: formData,
    });

    const result = await response.json();
    console.log('Response:', result);
  } catch (error) {
    console.error('Error:', error);
  }
}

testContactAPI();
