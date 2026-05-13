import sys
path = r"C:\Users\Victor\Documents\Proyectos\tivihub\src\app\landing\page.tsx"
with open(path, 'rb') as f:
    data = f.read()

# Check for any weird characters around line 18
lines = data.split(b'\n')
print(f"Total lines: {len(lines)}")
for i in range(16, 21):
    line = lines[i]
    print(f"Line {i+1}: len={len(line)}")
    # Check for any non-standard double quote characters
    for j, byte in enumerate(line):
        if byte == 0x201D or byte == 0x201C:  # smart quotes
            print(f"  Smart quote at byte {j}")
        if byte == 0x60 or byte == 0xB4:  # backtick/acute
            print(f"  Backtick/acute at byte {j}")
