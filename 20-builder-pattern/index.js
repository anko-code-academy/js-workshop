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
    this.selectCols.push(...columns);
    return this;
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
    let valStr;
    if (typeof value === "string") {
      valStr = `'${value.replace(/'/g, "\\'")}'`;
    } else if (typeof value === "boolean") {
      valStr = value ? "true" : "false";
    } else if (value === null) {
      valStr = "NULL";
    } else {
      valStr = value.toString();
    }
    this.whereClauses.push(`${column} ${operator} ${valStr}`);
    return this;
  }

  /**
   * Add order by clause
   * @param {string} column - Column to order by
   * @param {string} [direction='ASC'] - ASC or DESC
   * @returns {QueryBuilder} this
   */
  orderBy(column, direction = "ASC") {
    // TODO: Store order by clause
    this.orderByClauses.push(`${column} ${direction.toUpperCase()}`);
    return this;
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
  }

  /**
   * Build the query string
   * @returns {string} SQL query string
   */
  build() {
    // TODO: Build and return query string
    // Format: SELECT cols FROM table WHERE clauses ORDER BY clause LIMIT n
    if (!this.fromTable) {
      throw new Error("From table is required");
    }
    let query = "SELECT ";
    if (this.selectCols.length === 0) {
      query += "*";
    } else {
      query += this.selectCols.join(", ");
    }
    query += ` FROM ${this.fromTable}`;
    if (this.whereClauses.length > 0) {
      query += ` WHERE ${this.whereClauses.join(" AND ")}`;
    }
    if (this.orderByClauses.length > 0) {
      query += ` ORDER BY ${this.orderByClauses.join(", ")}`;
    }
    if (this.limitCount !== null) {
      query += ` LIMIT ${this.limitCount}`;
    }
    return query;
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
    this.tagName = "div";
    this.idAttr = null;
    this.classes = [];
    this.attributes = {};
    this.innerContent = "";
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
  }

  /**
   * Build HTML string
   * @returns {string} HTML element string
   */
  build() {
    // TODO: Build and return HTML string
    // Format: <tag id="..." class="..." attrs>content</tag>
    if (!this.tagName) {
      throw new Error("Tag name is required");
    }
    let attrs = "";
    if (this.idAttr) {
      attrs += ` id="${this.idAttr}"`;
    }
    if (this.classes.length > 0) {
      attrs += ` class="${this.classes.join(" ")}"`;
    }
    for (const [name, value] of Object.entries(this.attributes)) {
      attrs += ` ${name}="${value}"`;
    }
    let inner = this.innerContent || "";
    inner += this.children.join("");
    return `<${this.tagName}${attrs}>${inner}</${this.tagName}>`;
  }

  /**
   * Reset builder state
   * @returns {HTMLBuilder} this
   */
  reset() {
    // TODO: Reset all state
    this.tagName = null;
    this.idAttr = null;
    this.classes = [];
    this.attributes = {};
    this.innerContent = null;
    this.children = [];
    return this;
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
    this.config = {
      environment: "development",
      database: null,
      features: new Set(),
      logLevel: "info",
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
  }

  /**
   * Enable a feature
   * @param {string} feature - Feature name
   * @returns {ConfigBuilder} this
   */
  enableFeature(feature) {
    // TODO: Add feature to list
    this.config.features.add(feature);
    return this;
  }

  /**
   * Disable a feature
   * @param {string} feature - Feature name
   * @returns {ConfigBuilder} this
   */
  disableFeature(feature) {
    // TODO: Remove feature from list
    this.config.features.delete(feature);
    return this;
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
  }

  /**
   * Build configuration object
   * @returns {Object} Configuration object
   */
  build() {
    // TODO: Return copy of config
    return {
      ...this.config,
      features: [...this.config.features],
    };
  }
}

/**
 * Request Builder
 *
 * Builds HTTP request configurations.
 */
class RequestBuilder {
  constructor(baseUrl = "") {
    // TODO: Initialize state
    this.baseUrl = baseUrl;
    this.httpMethod = null;
    this.urlPath = null;
    this.queryParams = new Map();
    this.headersMap = new Map();
    this.requestBody = null;
  }

  /**
   * Set HTTP method
   * @param {string} method - GET, POST, PUT, DELETE, etc.
   * @returns {RequestBuilder} this
   */
  method(method) {
    this.httpMethod = method.toUpperCase();
    return this;
  }

  /**
   * Set URL path
   * @param {string} path - URL path
   * @returns {RequestBuilder} this
   */
  path(path) {
    this.urlPath = path;
    return this;
  }

  /**
   * Add query parameter
   * @param {string} key - Parameter name
   * @param {string} value - Parameter value
   * @returns {RequestBuilder} this
   */
  query(key, value) {
    this.queryParams.set(key, value);
    return this;
  }

  /**
   * Add header
   * @param {string} key - Header name
   * @param {string} value - Header value
   * @returns {RequestBuilder} this
   */
  header(key, value) {
    this.headersMap.set(key, value);
    return this;
  }

  /**
   * Set request body
   * @param {*} body - Request body
   * @returns {RequestBuilder} this
   */
  body(body) {
    this.requestBody = body;
    return this;
  }

  /**
   * Build request configuration
   * @returns {Object} Request config for fetch
   */
  build() {
    // TODO: Return fetch-compatible config
    let url = this.baseUrl;
    if (this.urlPath) {
      url = url.endsWith("/") ? url : url + "/";
      url += this.urlPath.replace(/^\/+/, "");
    }
    if (this.queryParams.size > 0) {
      const params = Array.from(this.queryParams.entries())
        .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
        .join("&");
      url += (url.includes("?") ? "&" : "?") + params;
    }

    const config = {
      method: this.httpMethod || "GET",
      url,
      headers: Object.fromEntries(this.headersMap),
    };

    if (this.requestBody !== null) {
      if (
        typeof this.requestBody === "object" &&
        this.requestBody !== null &&
        !(this.requestBody instanceof FormData)
      ) {
        config.body = this.requestBody;

        if (!config.headers["Content-Type"]) {
          config.headers["Content-Type"] = "application/json";
        }
      } else {
        config.body = this.requestBody;
      }
    }

    return config;
  }
}

module.exports = {
  QueryBuilder,
  HTMLBuilder,
  ConfigBuilder,
  RequestBuilder,
};
