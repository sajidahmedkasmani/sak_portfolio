import 'dotenv/config';
import mysql from 'mysql2/promise';

async function seedDatabase() {
  const connection = await mysql.createConnection({
    uri: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false } // Remote DB ke liye
  });

  console.log('✅ Database se connect ho gaya!');

  try {
    // 1. Profile Data
    await connection.query(`
      INSERT INTO Profile (name, role, tagline, email, location, github, linkedin) 
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `, [
      "Aapka Naam", 
      "Full Stack Developer", 
      "Modern web apps banata hoon", 
      "you@example.com", 
      "Pakistan", 
      "https://github.com/yourusername", 
      "https://linkedin.com/in/yourusername"
    ]);

    // 2. Skills Data
    await connection.query(`
      INSERT INTO Skill (category, name, \`order\`) 
      VALUES 
      ('Frontend', 'React', 1),
      ('Frontend', 'Next.js', 2),
      ('Backend', 'Node.js', 1),
      ('Database', 'MySQL', 1)
    `);

    // 3. Projects Data
    await connection.query(`
      INSERT INTO Project (title, description, tech, github, live, featured, \`order\`) 
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `, [
      "E-Commerce App", 
      "Full-stack e-commerce with Stripe", 
      "Next.js, Stripe, MySQL", 
      "https://github.com/yourusername/project1", 
      "https://project1.vercel.app", 
      1, 
      1
    ]);

    // 4. Experience Data
    await connection.query(`
      INSERT INTO Experience (role, company, period, description, \`order\`) 
      VALUES (?, ?, ?, ?, ?)
    `, [
      "Frontend Developer", 
      "Company Name", 
      "2023 - Present", 
      "Built responsive UIs", 
      1
    ]);

    console.log('🎉 Data successfully database mein daal diya gaya!');
    
  } catch (error) {
    console.error('❌ Data daalne mein error aaya:', error);
  } finally {
    await connection.end();
  }
}

seedDatabase();