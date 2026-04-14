import mysql from 'mysql2/promise';

async function testConnection() {
  console.log('\n🔍 Testing MySQL Connection via Node.js mysql2...\n');

  // Test 1: Basic connection
  console.log('Test 1: Basic connection with default settings');
  try {
    const conn1 = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: 'Meghu*2023*',
      database: 'medinest'
    });
    console.log('✅ SUCCESS: Basic connection worked!');
    await conn1.end();
  } catch (error) {
    console.log('❌ FAILED:', error.message);
    console.log('   Code:', error.code);
  }

  // Test 2: With waitForAuth flag
  console.log('\nTest 2: Connection with waitForAuth=true (for caching_sha2_password)');
  try {
    const conn2 = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: 'Meghu*2023*',
      database: 'medinest',
      waitForAuth: true
    });
    console.log('✅ SUCCESS: Connection with waitForAuth worked!');
    await conn2.end();
  } catch (error) {
    console.log('❌ FAILED:', error.message);
    console.log('   Code:', error.code);
  }

  // Test 3: With authPlugins disabled
  console.log('\nTest 3: Connection with authPlugins disabled');
  try {
    const conn3 = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: 'Meghu*2023*',
      database: 'medinest',
      authPlugins: {
        mysql_clear_password: () => () => 'Meghu*2023*'
      }
    });
    console.log('✅ SUCCESS: Connection with authPlugins worked!');
    await conn3.end();
  } catch (error) {
    console.log('❌ FAILED:', error.message);
    console.log('   Code:', error.code);
  }

  // Test 4: Using pool instead of direct connection
  console.log('\nTest 4: Using pool with waitForAuth');
  try {
    const pool = mysql.createPool({
      host: 'localhost',
      user: 'root',
      password: 'Meghu*2023*',
      database: 'medinest',
      waitForAuth: true,
      connectionLimit: 1
    });
    const conn4 = await pool.getConnection();
    console.log('✅ SUCCESS: Pool connection worked!');
    conn4.release();
    await pool.end();
  } catch (error) {
    console.log('❌ FAILED:', error.message);
    console.log('   Code:', error.code);
  }

  // Test 5: Simple SELECT to verify functionality
  console.log('\nTest 5: Test query execution (SELECT 1)');
  try {
    const pool = mysql.createPool({
      host: 'localhost',
      user: 'root',
      password: 'Meghu*2023*',
      database: 'medinest',
      waitForAuth: true
    });
    const conn5 = await pool.getConnection();
    const [rows] = await conn5.execute('SELECT 1 as test');
    console.log('✅ SUCCESS: Query executed!');
    console.log('   Result:', rows);
    conn5.release();
    await pool.end();
  } catch (error) {
    console.log('❌ FAILED:', error.message);
    console.log('   Code:', error.code);
  }

  console.log('\n✨ Testing complete!\n');
}

testConnection();
