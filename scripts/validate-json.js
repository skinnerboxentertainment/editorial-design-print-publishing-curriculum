/**
 * Validates the canonical instructional system JSON.
 * Usage: node scripts/validate-json.js <path-to-json>
 */
const fs = require('fs');
const path = require('path');

function validate(jsonPath) {
  console.log(`Validating: ${jsonPath}\n`);
  
  const raw = fs.readFileSync(jsonPath, 'utf8');
  let data;
  
  try {
    data = JSON.parse(raw);
  } catch (err) {
    console.error(`✗ Invalid JSON: ${err.message}`);
    process.exit(1);
  }
  
  const errors = [];
  const warnings = [];

  // Schema version
  if (!data.schema_version) errors.push('Missing schema_version');
  if (!data.document_type) errors.push('Missing document_type');
  if (!data.title) errors.push('Missing title');

  // Repository blueprint
  if (!data.repository_blueprint) {
    errors.push('Missing repository_blueprint');
  } else {
    if (!data.repository_blueprint.suggested_directories) {
      errors.push('Missing repository_blueprint.suggested_directories');
    }
  }

  // Content sections
  if (!data.content || !Array.isArray(data.content)) {
    errors.push('Missing or invalid content array');
  } else {
    data.content.forEach((section, i) => {
      if (!section.title) errors.push(`Section [${i}]: missing title`);
      if (!section.slug) warnings.push(`Section [${i}] (${section.title || 'unnamed'}): missing slug`);
      
      if (section.resources && Array.isArray(section.resources)) {
        section.resources.forEach((res, j) => {
          if (!res.id) errors.push(`Section [${i}], resource [${j}]: missing id`);
          if (!res.title) errors.push(`Section [${i}], resource [${j}]: missing title`);
        });
      }
    });
  }

  // Indexes
  if (!data.indexes) {
    warnings.push('Missing indexes object');
  } else {
    if (data.indexes.resource_count !== data.indexes.resources?.length) {
      warnings.push('resource_count does not match actual resources length');
    }
  }

  // Agent execution plan
  if (!data.agent_execution_plan) {
    warnings.push('Missing agent_execution_plan');
  }

  // Report
  console.log(`Schema version: ${data.schema_version || 'unknown'}`);
  console.log(`Title: ${data.title || 'unknown'}`);
  console.log(`Content sections: ${data.content?.length || 0}`);
  console.log(`Resources: ${data.indexes?.resource_count || 0}`);
  console.log(`URLs: ${data.indexes?.url_count || 0}\n`);

  if (errors.length > 0) {
    console.log(`✗ ${errors.length} error(s):`);
    errors.forEach(e => console.log(`  ✗ ${e}`));
  }

  if (warnings.length > 0) {
    console.log(`⚠ ${warnings.length} warning(s):`);
    warnings.forEach(w => console.log(`  ⚠ ${w}`));
  }

  if (errors.length === 0) {
    console.log('✅ Validation passed.');
  }

  process.exit(errors.length > 0 ? 1 : 0);
}

const targetPath = process.argv[2];
if (!targetPath) {
  console.error('Usage: node scripts/validate-json.js <path-to-json>');
  process.exit(1);
}
validate(path.resolve(targetPath));
