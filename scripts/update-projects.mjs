#!/usr/bin/env node
/**
 * @typedef {import('../src/project/helpers/projectBuilder.types').DependencyPointerType} DependencyPointerType
 */
import { getProject, getAllDependencies } from '@arpadroid/module';
import { spawnSync } from 'child_process';
import { log } from '@arpadroid/logger';

const project = getProject(undefined, undefined, { throwError: true });
await project.promise;
const deps = await getAllDependencies(project);
const cmd = deps.map(dep => dep.project.getUpdateCmd()).join(' && ');
const depNames = deps.map(dep => '@arpadroid/' + dep.project.name).join(', ');

const resolveLog = log.task(project.name, `Upgrading projects: ${depNames}`, {
    icon: '🔄',
    doneMessage: 'Upgrades completed, have a nice day! 👽'
});

spawnSync(cmd, { shell: true, stdio: 'inherit' });

resolveLog();
