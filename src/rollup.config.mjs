/* eslint-disable security/detect-non-literal-fs-filename */
import path from 'path';
import { cp, rm } from 'fs/promises';
import { getBuild, getAllDependencies } from '@arpadroid/module';
import { existsSync } from 'fs';
const { build = {}, plugins, project } = getBuild('framework') || {};

Array.isArray(plugins) &&
    plugins?.push({
        name: 'compile-types',
        buildEnd: async () => {
            if (!project?.path) return;
            const typesPath = path.join(project.path, 'dist', '@types');
            if (existsSync(typesPath)) {
                await rm(typesPath, { recursive: true, force: true });
            }
            const deps = await getAllDependencies(project);
            await Promise.all(
                deps.map(dep => {
                    const depTypesPath = path.join(dep.path, 'dist', '@types');
                    if (!existsSync(depTypesPath)) return;
                    return cp(depTypesPath, path.join(typesPath, dep.name), { recursive: true });
                })
            );
        }
    });
export default build;
