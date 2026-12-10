/*!
 * Copyright (c) Microsoft Corporation. All rights reserved.
 * Licensed under the MIT License. See License in the project root for license information.
 */

import * as path from 'path';

export const DefaultResultFile = 'temp.json';
export const DefaultEngineExecutable = 'dotnet';
export const DefaultEngineAssembly = 'Microsoft.Health.Fhir.Liquid.Converter.Tool.dll';
export const DefaultEngineExecCmd = `${DefaultEngineExecutable} ${DefaultEngineAssembly}`;
export const DefaultEngineOrasPackageName = 'oras_osx_amd64.tar.gz';
export const DefaultEngineOrasName = 'oras';
// Resolve engine folder relative to the bundled dist folder (sits beside /engine in the VSIX layout)
// Engine is bundled under client/engine in the packaged extension
export const DefaultEngineFolder = path.resolve(__dirname, '../client/engine');
export const TemplateFileExt = '.liquid';
export const MaxHistoryFilesNum = 20;
export const RemainHistoryFilesNum = 2;
