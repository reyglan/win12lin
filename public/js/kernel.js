/**
 * Windows 12 Kernel
 * Разработчики: Владеш & Вихрум
 * 
 * Ядро системы — управляет процессами, файловой системой и IPC
 */

const Kernel = {
    version: '12.0.1',
    kernelVersion: '6.8.0-win12',
    developers: ['Владеш', 'Вихрум'],
    processes: [],
    nextPid: 1,
    filesystem: {},
    
    init() {
        console.log(`[Kernel] Windows 12 v${this.version} загружается...`);
        console.log(`[Kernel] Ядро Linux ${this.kernelVersion}`);
        console.log(`[Kernel] Разработчики: ${this.developers.join(', ')}`);
        
        this.initFilesystem();
        this.startClock();
    },
    
    initFilesystem() {
        this.filesystem = {
            '/': {
                type: 'dir',
                children: {
                    'home': {
                        type: 'dir',
                        children: {
                            'user': {
                                type: 'dir',
                                children: {
                                    'Документы': { type: 'dir', children: {
                                        'readme.txt': { type: 'file', content: 'Добро пожаловать в Windows 12!\n\nЭто система, где ядро Linux работает с визуальной оболочкой на HTML.\n\nРазработчики: Владеш и Вихрум' },
                                        'заметки.txt': { type: 'file', content: 'TODO:\n- Починить баг в терминале\n- Добавить новые приложения\n- Оптимизировать ядро' }
                                    }},
                                    'Загрузки': { type: 'dir', children: {} },
                                    'Изображения': { type: 'dir', children: {} },
                                    'Музыка': { type: 'dir', children: {} },
                                    '.bashrc': { type: 'file', content: '# ~/.bashrc\nexport PS1="\\u@win12:\\w$ "\nalias ll="ls -la"\nalias cls="clear"' }
                                }
                            }
                        }
                    },
                    'etc': {
                        type: 'dir',
                        children: {
                            'hostname': { type: 'file', content: 'win12-desktop' },
                            'os-release': { type: 'file', content: 'NAME="Windows 12"\nVERSION="12.0.1"\nID=win12\nBUILD_BY="Владеш & Вихрум"' }
                        }
                    },
                    'tmp': { type: 'dir', children: {} },
                    'var': { type: 'dir', children: { 'log': { type: 'dir', children: {} } } }
                }
            }
        };
    },
    
    createProcess(name, type, data = {}) {
        const pid = this.nextPid++;
        const process = {
            pid,
            name,
            type,
            data,
            status: 'running',
            startTime: Date.now(),
            memory: Math.floor(Math.random() * 100) + 20
        };
        this.processes.push(process);
        console.log(`[Kernel] Процесс "${name}" запущен (PID: ${pid})`);
        return process;
    },
    
    killProcess(pid) {
        const idx = this.processes.findIndex(p => p.pid === pid);
        if (idx !== -1) {
            const proc = this.processes[idx];
            console.log(`[Kernel] Процесс "${proc.name}" (PID: ${pid}) завершён`);
            this.processes.splice(idx, 1);
            return true;
        }
        return false;
    },
    
    getProcessList() {
        return this.processes.map(p => ({
            pid: p.pid,
            name: p.name,
            status: p.status,
            memory: p.memory + 'MB',
            uptime: Math.floor((Date.now() - p.startTime) / 1000) + 's'
        }));
    },
    
    resolvePath(path) {
        const parts = path.split('/').filter(p => p);
        let current = this.filesystem['/'];
        for (const part of parts) {
            if (current.type !== 'dir' || !current.children[part]) {
                return null;
            }
            current = current.children[part];
        }
        return current;
    },
    
    readFile(path) {
        const node = this.resolvePath(path);
        if (node && node.type === 'file') {
            return node.content;
        }
        return null;
    },
    
    listDir(path) {
        const node = this.resolvePath(path);
        if (node && node.type === 'dir') {
            return Object.keys(node.children).map(name => ({
                name,
                type: node.children[name].type
            }));
        }
        return null;
    },
    
    writeFile(path, content) {
        const parts = path.split('/').filter(p => p);
        const fileName = parts.pop();
        let current = this.filesystem['/'];
        for (const part of parts) {
            if (!current.children[part]) return false;
            current = current.children[part];
        }
        current.children[fileName] = { type: 'file', content };
        return true;
    },
    
    startClock() {
        const updateClock = () => {
            const now = new Date();
            const time = now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
            const date = now.toLocaleDateString('ru-RU');
            
            const clockTime = document.getElementById('clock-time');
            const clockDate = document.getElementById('clock-date');
            const lockClock = document.getElementById('lock-clock');
            const lockDate = document.getElementById('lock-date');
            
            if (clockTime) clockTime.textContent = time;
            if (clockDate) clockDate.textContent = date;
            if (lockClock) lockClock.textContent = time;
            if (lockDate) lockDate.textContent = now.toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' });
        };
        
        updateClock();
        setInterval(updateClock, 1000);
    },
    
    getSystemInfo() {
        return {
            os: 'Windows 12',
            version: this.version,
            kernel: this.kernelVersion,
            developers: this.developers,
            processes: this.processes.length,
            uptime: Math.floor((Date.now() - bootTime) / 1000),
            arch: 'x86_64',
            shell: 'Win12-Shell 2.0'
        };
    }
};

let bootTime = Date.now();
