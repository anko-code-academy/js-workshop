/**
 * Builder Pattern Implementation
 */

/**
 * Query Builder
 *
 * Builds SQL-like query strings.
 */
class QueryBuilder {
  constructor() {
    // TODO: Initialize state
    // this.selectCols = [];
    // this.fromTable = null;
    // this.whereClauses = [];
    // this.orderByClauses = [];
    // this.limitCount = null;

    this.selectCols = [];
    this.fromTable = null;
    this.whereClauses = [];
    this.orderByClauses = [];
    this.limitCount = null;
  }

  /**
   * Select columns
   * @param {...string} columns - Column names
   * @returns {QueryBuilder} this
   */
  select(...columns) {
    // TODO: Store columns
    this.selectCols = columns;
    return this;
    //throw new Error("Not implemented");
  }

  /**
   * From table
   * @param {string} table - Table name
   * @returns {QueryBuilder} this
   */
  from(table) {
    // TODO: Store table name
    this.fromTable = table;
    return this;
    //throw new Error("Not implemented");
  }

  /**
   * Add where clause
   * @param {string} column - Column name
   * @param {string} operator - Comparison operator
   * @param {*} value - Value to compare
   * @returns {QueryBuilder} this
   */
  where(column, operator, value) {
    // TODO: Store where clause
    this.whereClauses.push(`${column} ${operator} ${value}`);
    return this;
    //throw new Error("Not implemented");
  }

  /**
   * Add order by clause
   * @param {string} column - Column to order by
   * @param {string} [direction='ASC'] - ASC or DESC
   * @returns {QueryBuilder} this
   */
  orderBy(column, direction = "ASC") {
    // TODO: Store order by clause
    this.orderByClauses.push(`${column} ${direction}`);
    return this;
    //throw new Error("Not implemented");
  }

  /**
   * Set limit
   * @param {number} count - Maximum rows
   * @returns {QueryBuilder} this
   */
  limit(count) {
    // TODO: Store limit
    this.limitCount = count;
    return this;
    //throw new Error("Not implemented");
  }

  /**
   * Build the query string
   * @returns {string} SQL query string
   */
  build() {
    // TODO: Build and return query string
    // Format: SELECT cols FROM table WHERE clauses ORDER BY clause LIMIT n
    if (!this.fromTable || this.selectCols.length === 0) {
      throw new Error('SELECT and FROM required');
    }

    let query = `SELECT ${this.selectCols.join(", ")} FROM ${this.fromTable}`;

    if (this.whereClauses.length > 0) {
      query += ' WHERE ' + this.whereClauses.join(' AND ');
    }

    if (this.orderByClauses.length > 0) {
      query += ' ORDER BY ' + this.orderByClauses.join(', ');
    }

    if (this.limitCount != null) {
      query += ' LIMIT ' + this.limitCount;
    }

    return query;
    //throw new Error("Not implemented");
  }

  /**
   * Reset builder state
   * @returns {QueryBuilder} this
   */
  reset() {
    // TODO: Reset all state
    this.selectCols = [];
    this.fromTable = null;
    this.whereClauses = [];
    this.orderByClauses = [];
    this.limitCount = null;
    return this;
    //throw new Error("Not implemented");
  }
}

/**
 * HTML Builder
 *
 * Builds HTML element strings.
 */
class HTMLBuilder {
  constructor() {
    // TODO: Initialize state
    // this.tagName = 'div';
    // this.idAttr = null;
    // this.classes = [];
    // this.attributes = {};
    // this.innerContent = '';
    // this.children = [];

    this.tagName = 'div';
    this.idAttr = null;
    this.classes = [];
    this.attributes = {};
    this.innerContent = '';
    this.children = [];
  }

  /**
   * Set tag name
   * @param {string} name - HTML tag name
   * @returns {HTMLBuilder} this
   */
  tag(name) {
    // TODO: Store tag name
    this.tagName = name;
    return this;
    //throw new Error("Not implemented");
  }

  /**
   * Set id attribute
   * @param {string} id - Element ID
   * @returns {HTMLBuilder} this
   */
  id(id) {
    // TODO: Store id
    this.idAttr = id;
    return this;
    //throw new Error("Not implemented");
  }

  /**
   * Add classes
   * @param {...string} classNames - Class names to add
   * @returns {HTMLBuilder} this
   */
  class(...classNames) {
    // TODO: Store classes
    this.classes.push(...classNames);
    return this;
    //throw new Error("Not implemented");
  }

  /**
   * Add attribute
   * @param {string} name - Attribute name
   * @param {string} value - Attribute value
   * @returns {HTMLBuilder} this
   */
  attr(name, value) {
    // TODO: Store attribute
    this.attributes[name] = value;
    return this;
    //throw new Error("Not implemented");
  }

  /**
   * Set inner content
   * @param {string} content - Text content
   * @returns {HTMLBuilder} this
   */
  content(content) {
    // TODO: Store content
    this.innerContent = content;
    return this;
    //throw new Error("Not implemented");
  }

  /**
   * Add child element
   * @param {string} childHtml - Child HTML string
   * @returns {HTMLBuilder} this
   */
  child(childHtml) {
    // TODO: Store child
    this.children.push(childHtml);
    return this;
    //throw new Error("Not implemented");
  }

  /**
   * Build HTML string
   * @returns {string} HTML element string
   */
  build() {
    // TODO: Build and return HTML string
    // Format: <tag id="..." class="..." attrs>content</tag>
    let attrs = '';
    if (this.idAttr) attrs += ` id="${this.idAttr}"`;
    if (this.classes.length) attrs += ` class="${this.classes.join(' ')}"`;
    for (const [k, v] of Object.entries(this.attributes)) {
      attrs += ` ${k}="${v}"`;
    }

    const childrenHtml = this.children.join('');
    return `<${this.tagName}${attrs}>${this.innerContent}${childrenHtml}</${this.tagName}>`;
    //throw new Error("Not implemented");
  }

  /**
   * Reset builder state
   * @returns {HTMLBuilder} this
   */
  reset() {
    // TODO: Reset all state
    this.tagName = "div";
    this.idAttr = null;
    this.classes = [];
    this.attributes = {};
    this.innerContent = "";
    this.children = [];
    return this;
    //throw new Error("Not implemented");
  }
}

/**
 * Config Builder
 *
 * Builds configuration objects.
 */
class ConfigBuilder {
  constructor() {
    // TODO: Initialize state
    // this.config = {
    //   environment: 'development',
    //   database: null,
    //   features: [],
    //   logLevel: 'info'
    // };
    this.config = {
      environment: 'development',
      database: null,
      features: [],
      logLevel: 'info'
    };
  }

  /**
   * Set environment
   * @param {string} env - Environment name
   * @returns {ConfigBuilder} this
   */
  setEnvironment(env) {
    // TODO: Set environment
    this.config.environment = env;
    return this;
    // throw new Error("Not implemented");
  }

  /**
   * Set database configuration
   * @param {Object} dbConfig - Database config object
   * @returns {ConfigBuilder} this
   */
  setDatabase(dbConfig) {
    // TODO: Set database config
    this.config.database = dbConfig;
    return this;
    //throw new Error("Not implemented");
  }

  /**
   * Enable a feature
   * @param {string} feature - Feature name
   * @returns {ConfigBuilder} this
   */
  enableFeature(feature) {
    // TODO: Add feature to list
    if (!this.config.features.includes(feature)) this.config.features.push(feature);
    return this;
    //throw new Error("Not implemented");
  }

  /**
   * Disable a feature
   * @param {string} feature - Feature name
   * @returns {ConfigBuilder} this
   */
  disableFeature(feature) {
    // TODO: Remove feature from list
    this.config.features = this.config.features.filter(f => f !== feature);
    return this;
    //throw new Error("Not implemented");
  }

  /**
   * Set log level
   * @param {string} level - Log level
   * @returns {ConfigBuilder} this
   */
  setLogLevel(level) {
    // TODO: Set log level
    this.config.logLevel = level;
    return this;
    //throw new Error("Not implemented");
  }

  /**
   * Build configuration object
   * @returns {Object} Configuration object
   */
  build() {
    // TODO: Return copy of config
    return JSON.parse(JSON.stringify(this.config));
    //throw new Error("Not implemented");
  }
}

/**
 * Request Builder
 *
 * Builds HTTP request configurations.
 */
class RequestBuilder {
  constructor(baseUrl = '') {
    // TODO: Initialize state
    this.baseUrl = baseUrl;
    this.config = {
      method : "GET",
      path: "",
      queryParams: {},
      headers: {},
      body: null
    }

  }

  /**
   * Set HTTP method
   * @param {string} method - GET, POST, PUT, DELETE, etc.
   * @returns {RequestBuilder} this
   */
  method(method) {
    this.config.method = method;
    return this;
    //throw new Error("Not implemented");
  }

  /**
   * Set URL path
   * @param {string} path - URL path
   * @returns {RequestBuilder} this
   */
  path(path) {
    this.config.path = path;
    return this;
    //throw new Error("Not implemented");
  }

  /**
   * Add query parameter
   * @param {string} key - Parameter name
   * @param {string} value - Parameter value
   * @returns {RequestBuilder} this
   */
  query(key, value) {
    if (!this.config.queryParams[key]) {
      this.config.queryParams[key] = [];
    }
    this.config.queryParams[key].push(value);
    return this;
    //throw new Error("Not implemented");
  }

  /**
   * Add header
   * @param {string} key - Header name
   * @param {string} value - Header value
   * @returns {RequestBuilder} this
   */
  header(key, value) {
    this.config.headers[key] = value;
    return this;
    //throw new Error("Not implemented");
  }

  /**
   * Set request body
   * @param {*} body - Request body
   * @returns {RequestBuilder} this
   */
  body(body) {
    this.config.body = body;
    return this;
    //throw new Error("Not implemented");
  }

  /**
   * Build request configuration
   * @returns {Object} Request config for fetch
   */
  build() {
    // TODO: Return fetch-compatible config
    let url = this.baseUrl + this.config.path;

    const queryParts = [];
    for (const key in this.config.queryParams) {
      const values = this.config.queryParams[key];
      for (let i = 0; i < values.length; i++) {
        queryParts.push(`${key}=${values[i]}`);
      }
    }

    if (queryParts.length > 0) {
      url += '?' + queryParts.join('&');
    }

    return {
      url: url,
      method: this.config.method,
      headers: this.config.headers,
      body: this.config.method === "GET" ? undefined : this.config.body,
    };
    //throw new Error("Not implemented");
  }
}

module.exports = {
  QueryBuilder,
  HTMLBuilder,
  ConfigBuilder,
  RequestBuilder,
};
