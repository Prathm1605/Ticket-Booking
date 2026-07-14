import { spawn } from 'child_process';

const child = spawn('npx', ['prisma', 'migrate', 'dev', '--name', 'seat_category_updates'], {
  shell: true,
  stdio: ['pipe', 'pipe', 'pipe']
});

child.stdout.on('data', (data) => {
  const str = data.toString();
  console.log(str);
  if (str.toLowerCase().includes('yes')) {
    child.stdin.write('y\n');
  } else if (str.toLowerCase().includes('fail')) {
    child.stdin.write('y\n');
  }
});

child.stderr.on('data', (data) => {
  console.error(data.toString());
});

child.on('close', (code) => {
  console.log(`Migration script exited with code ${code}`);
});
