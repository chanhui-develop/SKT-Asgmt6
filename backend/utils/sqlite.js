/**
 * SQLite Promise Wrapper
 *
 * sqlite3는 기본적으로 callback 방식이므로
 * async/await 사용을 위해 Promise 형태로 변환한다.
 */


/**
 * INSERT / UPDATE / DELETE 실행
 *
 * 반환:
 * {
 *   id: 생성된 row id,
 *   changes: 변경된 row 개수
 * }
 */
export function run(db, sql, params = []) {

    return new Promise((resolve, reject) => {

        db.run(sql, params, function(error) {

            if (error) {
                return reject(error);
            }

            resolve({
                id: this.lastID,
                changes: this.changes
            });

        });

    });

}



/**
 * 단일 데이터 조회
 *
 * 반환:
 * object 또는 undefined
 */
export function get(db, sql, params = []) {

    return new Promise((resolve, reject) => {

        db.get(sql, params, (error, row) => {

            if (error) {
                return reject(error);
            }

            resolve(row);

        });

    });

}



/**
 * 여러 데이터 조회
 *
 * 반환:
 * Array
 */
export function all(db, sql, params = []) {

    return new Promise((resolve, reject) => {

        db.all(sql, params, (error, rows) => {

            if (error) {
                return reject(error);
            }

            resolve(rows);

        });

    });

}