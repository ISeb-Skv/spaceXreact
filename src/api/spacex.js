import launchpadsData from '../data/launchpads.json';
import launchesData from '../data/launches.json';

class SpaceX {
    async launches() {
        return new Promise(resolve => setTimeout(() => resolve(launchesData), 300));
    }
    async launchpads() {
        return new Promise(resolve => setTimeout(() => resolve(launchpadsData), 300));
    }
    async launchpad(id) {
        const pad = launchpadsData.find(p => p.id === id);
        return Promise.resolve(pad);
    }
}

export { SpaceX };
